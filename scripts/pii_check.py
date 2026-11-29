#!/usr/bin/env python3
"""The VALE personal-data check.

Fails (exit code 1) if any file tracked by git contains something that looks
like personal data, or is a raw data file. Runs in GitHub Actions on every
pull request and every push to main – and you can run it locally:

    python3 scripts/pii_check.py

Rule (see the VALE handbook): no personal data in GitHub repos, public or
private. Data lives in Supabase. Role addresses (contact@, info@ …) that we
publish on purpose can be listed in .pii-allowlist.
"""
import os
import re
import subprocess
import sys

# ---------------------------------------------------------------- settings --
# File types that are raw data / exports. They never belong in a repo.
BLOCKED_EXTENSIONS = {
    ".csv", ".tsv", ".xlsx", ".xls", ".xlsm", ".ods", ".numbers",
    ".sqlite", ".sqlite3", ".db", ".sql", ".dump", ".bak", ".parquet",
    ".vcf", ".mbox", ".eml", ".pst",
}
# Files we never read (binary or generated). Images are allowed but see the
# handbook: photos of people live in Supabase Storage, not in git.
SKIP_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".ico", ".avif",
    ".woff", ".woff2", ".ttf", ".otf", ".eot", ".mp4", ".mov", ".webm",
    ".mp3", ".wav", ".zip", ".gz", ".pdf", ".lock",
}
SKIP_FILES = {"package-lock.json", "pnpm-lock.yaml", "yarn.lock", "bun.lockb",
              ".pii-allowlist"}
# Email domains that are never personal.
SAFE_EMAIL_DOMAINS = ("example.com", "example.org", "example.net", "test.com",
                      "users.noreply.github.com", "noreply.github.com",
                      "anthropic.com")
SAFE_EMAIL_LOCALPARTS = ("noreply", "no-reply", "donotreply", "git", "user",
                         "name", "you", "your.name", "firstname.lastname")

EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
# International phone numbers: a + or 00 prefix, country code, then 8-15 digits
PHONE = re.compile(r"(?<![\w+])(?:\+|00)[1-9]\d{0,2}[\s.-]?(?:\(?\d{1,4}\)?[\s.-]?){2,5}\d{2,4}(?!\w)")
# Swedish personnummer / samordningsnummer: YYMMDD-NNNN or YYYYMMDDNNNN
PERSONNUMMER = re.compile(r"(?<!\d)(?:19|20)?(\d{2})(\d{2})(\d{2})[-+]?(\d{4})(?!\d)")
IBAN = re.compile(r"\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,4})?\b")
# Card numbers as people write them: 4-4-4-4 groups (or 4-6-5 for Amex), or 15-16
# digits in a row starting with 3-6. Avoids timestamps, ids and SVG coordinates.
CARD = re.compile(r"(?<![\w.])(?:\d{4}[ -]\d{4}[ -]\d{4}[ -]\d{4}|\d{4}[ -]\d{6}[ -]\d{5}|[3-6]\d{14,15})(?![\w.])")


def luhn_ok(digits):
    total, alt = 0, False
    for d in reversed(digits):
        n = int(d)
        if alt:
            n *= 2
            if n > 9:
                n -= 9
        total += n
        alt = not alt
    return total % 10 == 0


def load_allowlist():
    allowed = set()
    if os.path.exists(".pii-allowlist"):
        for line in open(".pii-allowlist", encoding="utf-8"):
            line = line.split("#", 1)[0].strip().lower()
            if line:
                allowed.add(line)
    return allowed


def email_is_ok(addr, allowed):
    a = addr.lower()
    local, _, domain = a.partition("@")
    if a in allowed or domain in allowed:
        return True
    if domain.endswith(SAFE_EMAIL_DOMAINS) or local in SAFE_EMAIL_LOCALPARTS:
        return True
    # package@version strings like "lodash@4.17.21" are not emails
    if re.fullmatch(r"[\d.]+", domain.rsplit(".", 1)[0] or ""):
        return True
    return False


def scan_text(text, allowed):
    findings = []
    for m in EMAIL.finditer(text):
        if not email_is_ok(m.group(), allowed):
            findings.append(("email address", m.group()))
    for m in PHONE.finditer(text):
        raw = m.group().strip()
        digits = re.sub(r"\D", "", raw)
        if 8 <= len(digits) <= 15 and raw.lower() not in allowed:
            findings.append(("phone number", raw))
    for m in PERSONNUMMER.finditer(text):
        yy, mm, dd, nnnn = m.groups()
        month, day = int(mm), int(dd)
        if 1 <= month <= 12 and (1 <= day <= 31 or 61 <= day <= 91):
            if luhn_ok(yy + mm + dd + nnnn):
                findings.append(("Swedish personal identity number", m.group()))
    for m in IBAN.finditer(text):
        findings.append(("bank account (IBAN)", m.group()))
    for m in CARD.finditer(text):
        digits = re.sub(r"\D", "", m.group())
        if 13 <= len(digits) <= 19 and luhn_ok(digits) and len(set(digits)) > 2:
            findings.append(("payment card number", m.group()))
    return findings


def tracked_files():
    out = subprocess.run(["git", "ls-files", "-z"], capture_output=True, check=True)
    return [f for f in out.stdout.decode().split("\0") if f]


def mask(value):
    return value if len(value) <= 6 else value[:3] + "…" + value[-2:]


def main():
    allowed = load_allowlist()
    problems = []
    for path in tracked_files():
        name = os.path.basename(path)
        ext = os.path.splitext(name)[1].lower()
        if ext in BLOCKED_EXTENSIONS:
            problems.append((path, 0, "raw data file type", ext))
            continue
        if ext in SKIP_EXTENSIONS or name in SKIP_FILES or not os.path.isfile(path):
            continue
        try:
            with open(path, encoding="utf-8") as fh:
                for lineno, line in enumerate(fh, 1):
                    for kind, value in scan_text(line, allowed):
                        problems.append((path, lineno, kind, value))
        except UnicodeDecodeError:
            continue  # binary file

    if not problems:
        print("✅ No personal data found.")
        return 0

    print("❌ Possible personal data found. Remove it before merging.\n")
    for path, lineno, kind, value in problems:
        where = f"{path}:{lineno}" if lineno else path
        print(f"  {where}  –  {kind}: {mask(value)}")
    print(f"\n{len(problems)} finding(s). Personal data belongs in Supabase, not in git.")
    print("If a finding is a public role address we publish on purpose (e.g. contact@…),")
    print("add it to .pii-allowlist. See the VALE handbook: security-and-data.md")
    return 1


if __name__ == "__main__":
    sys.exit(main())

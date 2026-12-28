"""Read-only quiz funnel by page, using the same GA4 environment as daily_report.py. No emails.

python scripts/funnel_report.py --day yesterday --lang en
python scripts/funnel_report.py --csv export.csv      (offline: eventName,pagePath,eventCount)
"""
import argparse
from collections import defaultdict
import csv
import sys

STEPS = ["quiz_visit", "test_start", "test_complete", "result_view", "affiliate_view", "affiliate_click", "next_quiz"]
RATES = {
    "start_rate": ("test_start", "quiz_visit"),
    "complete_rate": ("test_complete", "test_start"),
    "card_ctr": ("affiliate_click", "affiliate_view"),
    "next_rate": ("next_quiz", "result_view"),
}
COLUMNS = ["pagePath", *STEPS, *RATES, "clicks_per_100_results"]


def is_english(path):
    return path == "/en" or path.startswith("/en/")


def line(path, counts):
    row = {"pagePath": path, **{step: counts[step] for step in STEPS}}
    for name, (part, whole) in RATES.items():
        row[name] = f"{100 * counts[part] / counts[whole]:.1f}%" if counts[whole] else "-"
    shown = counts["result_view"]
    row["clicks_per_100_results"] = f"{100 * counts['affiliate_click'] / shown:.1f}" if shown else "-"
    return row


def funnel(rows, lang="all"):
    """Event counts per page. The ALL row covers pages where a quiz was started."""
    pages = defaultdict(lambda: defaultdict(int))
    for row in rows:
        path = row["pagePath"]
        if row["eventName"] in STEPS and (lang == "all" or is_english(path) == (lang == "en")):
            pages[path][row["eventName"]] += int(row["eventCount"])
    total = defaultdict(int)
    for counts in pages.values():
        if counts["test_start"]:
            for step in STEPS:
                total[step] += counts[step]
    ordered = sorted(pages.items(), key=lambda item: (-item[1]["quiz_visit"], item[0]))
    return [line("ALL", total), *(line(path, counts) for path, counts in ordered)]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Quiz funnel by page")
    parser.add_argument("--day", default="yesterday", help="yesterday, today, or YYYY-MM-DD")
    parser.add_argument("--lang", default="en", choices=["en", "ko", "all"])
    parser.add_argument("--csv", help="Offline CSV with eventName,pagePath,eventCount headers")
    args = parser.parse_args()
    if args.csv:
        with open(args.csv, newline="", encoding="utf-8-sig") as stream:
            source = list(csv.DictReader(x for x in stream if not x.startswith("#")))
    else:
        from affiliate_ctr import report
        source = report(args.day)
    out = csv.DictWriter(sys.stdout, COLUMNS, lineterminator="\n")
    out.writeheader()
    out.writerows(funnel(source, args.lang))

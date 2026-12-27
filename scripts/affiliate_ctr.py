"""Read-only report, with the same GA4 environment as daily_report.py. No emails."""
import argparse
from collections import defaultdict
import csv
import json
import os
import sys


def totals(rows):
    by_path = defaultdict(lambda: [0, 0])
    for row in rows:
        name = row["eventName"]
        if name not in ("affiliate_view", "affiliate_click"):
            continue
        path = row["pagePath"]
        n = int(row["eventCount"])
        for key in ("ALL", path):
            by_path[key][int(name == "affiliate_click")] += n
    for path, (views, clicks) in sorted(by_path.items(), key=lambda x: (x[0] != "ALL", -x[1][0], x[0])):
        yield [path, views, clicks, f"{100*clicks/views:.2f}%" if views else "—"]


def report(day):
    import daily_report as ga
    credentials = ga.service_account.Credentials.from_service_account_info(
        json.loads(ga.require_env("GA4_CREDENTIALS_JSON")),
        scopes=["https://www.googleapis.com/auth/analytics.readonly"],
    )
    return ga.run_report(ga.BetaAnalyticsDataClient(credentials=credentials),
                         ga.require_env("GA4_PROPERTY_ID"), ["eventName", "pagePath"],
                         ["eventCount"], day, limit=100000)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="CTR by page, after affiliate_view collection starts")
    parser.add_argument("--day", default="yesterday", help="yesterday, today, or YYYY-MM-DD")
    parser.add_argument("--csv", help="Offline CSV with eventName,pagePath,eventCount headers")
    args = parser.parse_args()
    if args.csv:
        with open(args.csv, newline="", encoding="utf-8-sig") as stream:
            source = list(csv.DictReader(line for line in stream if not line.startswith("#")))
    else:
        source = report(args.day)
    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["pagePath","affiliate_view","affiliate_click","CTR"])
    out.writerows(totals(source))

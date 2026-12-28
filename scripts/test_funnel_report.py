"""Offline test: python scripts/test_funnel_report.py"""
import unittest
from funnel_report import funnel


def rows(path, **events):
    return [{"eventName": k, "pagePath": path, "eventCount": str(v)} for k, v in events.items()]


class FunnelTest(unittest.TestCase):
    def test_rates_for_each_step(self):
        data = rows("/en/money", quiz_visit=200, test_start=100, test_complete=80, result_view=80,
                    affiliate_view=120, affiliate_click=6, next_quiz=20)
        table = {r["pagePath"]: r for r in funnel(data)}
        r = table["/en/money"]
        self.assertEqual((r["start_rate"], r["complete_rate"], r["card_ctr"], r["next_rate"]),
                         ("50.0%", "80.0%", "5.0%", "25.0%"))
        self.assertEqual(r["clicks_per_100_results"], "7.5")
        self.assertEqual(table["ALL"]["quiz_visit"], 200)

    def test_all_row_counts_quizzes_only(self):
        data = rows("/en/money", quiz_visit=10, test_start=5) + rows("/en", quiz_visit=90)
        self.assertEqual(funnel(data)[0]["quiz_visit"], 10)

    def test_language_filter_and_empty_values(self):
        data = rows("/money", quiz_visit=10, test_start=5) + rows("/enemy", quiz_visit=3) + rows("/en/love", quiz_visit=4)
        self.assertEqual([r["pagePath"] for r in funnel(data, "en")], ["ALL", "/en/love"])
        self.assertEqual([r["pagePath"] for r in funnel(data, "ko")], ["ALL", "/money", "/enemy"])
        self.assertEqual(funnel(data, "en")[1]["complete_rate"], "-")
        self.assertEqual(funnel([])[0]["start_rate"], "-")


if __name__ == "__main__":
    unittest.main()

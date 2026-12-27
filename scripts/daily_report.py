"""사주×심리.zip 일일 GA4 분석 + Gemini 수익화 보고서 Gmail 발송 스크립트.

필요한 환경변수
  GA4_PROPERTY_ID       GA4 속성 ID (숫자 9자리 안팎, 측정 ID G-... 가 아님)
  GA4_CREDENTIALS_JSON  Google Cloud 서비스 계정 JSON 전체 문자열
  GEMINI_API_KEY        Google AI Studio API 키
  GMAIL_USER            보내는 Gmail 주소
  GMAIL_APP_PASSWORD    Gmail 앱 비밀번호 (16자리)
  REPORT_TO_EMAIL       받는 주소 (비어 있으면 GMAIL_USER)
선택
  GEMINI_MODEL          기본값 gemini-3.5-flash
                        (gemini-2.5-flash는 신규 사용자에게 404로 막혀 기본값에서 뺌)
"""

from __future__ import annotations

import html
import json
import os
import re
import smtplib
import sys
from datetime import datetime, timedelta, timezone
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from google import genai
from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import (
    DateRange,
    Dimension,
    Metric,
    OrderBy,
    RunReportRequest,
)
from google.oauth2 import service_account

KST = timezone(timedelta(hours=9))
SITE_URL = "https://saju2027.com"
DEFAULT_MODEL = "gemini-3.5-flash"
# 기본 모델이 오류일 때 한 번 더 시도할 모델 (2026-12 Gemini API 오류 메시지가 권장한 모델)
FALLBACK_MODEL = "gemini-3.5-flash-lite"

SUMMARY_METRICS = [
    "activeUsers",
    "sessions",
    "screenPageViews",
    "averageSessionDuration",
    "bounceRate",
]


def require_env(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        sys.exit(f"[오류] 환경변수 {name} 가 비어 있습니다.")
    return value


def to_number(value: str):
    try:
        number = float(value)
    except (TypeError, ValueError):
        return value
    return int(number) if number.is_integer() else round(number, 4)


def run_report(client, property_id, dimensions, metrics, date_range, order_metric=None, limit=None):
    request = RunReportRequest(
        property=f"properties/{property_id}",
        dimensions=[Dimension(name=d) for d in dimensions],
        metrics=[Metric(name=m) for m in metrics],
        date_ranges=[DateRange(start_date=date_range, end_date=date_range)],
    )
    if order_metric:
        request.order_bys = [
            OrderBy(metric=OrderBy.MetricOrderBy(metric_name=order_metric), desc=True)
        ]
    if limit:
        request.limit = limit
    response = client.run_report(request)
    rows = []
    for row in response.rows:
        item = {}
        for header, value in zip(response.dimension_headers, row.dimension_values):
            item[header.name] = value.value
        for header, value in zip(response.metric_headers, row.metric_values):
            item[header.name] = to_number(value.value)
        rows.append(item)
    return rows


# 결과 공유·재방문·추천 클릭 등 사이트에서 직접 보내는 이벤트
ENGAGEMENT_EVENTS = {
    "test_start", "test_complete", "next_quiz", "share_click", "card_save",
    "story_open", "story_save", "story_share", "story_link",
    "daily_return", "daily_checkin", "daily_calendar", "tomorrow_preview", "banner_view",
}


def conversion(client, property_id, day) -> dict:
    """제휴 링크 노출·클릭(페이지별 CTR)과 참여 이벤트 수. 실패해도 나머지 보고서는 보낸다."""
    from affiliate_ctr import totals

    try:
        rows = run_report(client, property_id, ["eventName", "pagePath"], ["eventCount"], day, limit=100000)
    except Exception as error:
        print(f"[경고] 제휴·참여 이벤트 조회 실패: {error}", file=sys.stderr)
        return {"affiliate_ctr": [], "engagement_events": []}
    ctr = [
        {"pagePath": path, "views": views, "clicks": clicks, "ctr": rate}
        for path, views, clicks, rate in totals(rows)
    ]
    counts: dict[str, int] = {}
    for row in rows:
        if row["eventName"] in ENGAGEMENT_EVENTS:
            counts[row["eventName"]] = counts.get(row["eventName"], 0) + int(row["eventCount"])
    events = [{"event": k, "count": v} for k, v in sorted(counts.items(), key=lambda x: -x[1])]
    return {"affiliate_ctr": ctr[:11], "engagement_events": events}


def summary(client, property_id, day):
    rows = run_report(client, property_id, [], SUMMARY_METRICS, day)
    if not rows:
        return {m: 0 for m in SUMMARY_METRICS}
    return rows[0]


def collect_ga4_data(property_id: str, credentials_json: str) -> dict:
    info = json.loads(credentials_json)
    credentials = service_account.Credentials.from_service_account_info(
        info, scopes=["https://www.googleapis.com/auth/analytics.readonly"]
    )
    client = BetaAnalyticsDataClient(credentials=credentials)
    return {
        **conversion(client, property_id, "today"),
        "today_summary": summary(client, property_id, "today"),
        "yesterday_summary": summary(client, property_id, "yesterday"),
        "top_pages": run_report(
            client,
            property_id,
            ["pagePath"],
            ["screenPageViews", "activeUsers", "averageSessionDuration"],
            "today",
            order_metric="screenPageViews",
            limit=15,
        ),
        "top_sources": run_report(
            client,
            property_id,
            ["sessionSourceMedium"],
            ["sessions", "activeUsers"],
            "today",
            order_metric="sessions",
            limit=10,
        ),
        "devices": run_report(
            client,
            property_id,
            ["deviceCategory"],
            ["activeUsers"],
            "today",
            order_metric="activeUsers",
        ),
    }


def build_prompt(data: dict, report_date: str) -> str:
    return f"""너는 사주·심리테스트 웹앱 '사주×심리.zip'({SITE_URL})의 그로스·수익화 분석가다.
아래 GA4 데이터(JSON)만 근거로 {report_date} 일일 보고서를 한국어로 작성하라.

[절대 규칙]
- 데이터에 없는 수치·사실을 지어내지 마라. 데이터가 0이거나 비어 있으면 "데이터 없음"이라고 쓰고 원인 후보(추적 미설치, 집계 지연 등)만 언급하라.
- 수익(원) 금액은 데이터에 없으므로 추정 금액을 쓰지 마라.
- bounceRate는 0~1 비율이니 %로 바꿔 표기하라. averageSessionDuration은 초 단위이니 "N분 N초"로 표기하라.
- affiliate_ctr의 views·clicks는 제휴 링크(쿠팡·카카오·아마존)가 화면에 1초 이상 보인 횟수와 클릭 수이고, pagePath가 ALL인 행이 전체 합계다. 이 데이터는 2026-12-28부터 모이므로 그 이전과 비교하지 마라. views가 30 미만이면 "표본이 적어 판단 보류"라고 적어라.
- 오늘 데이터는 밤 10시 기준 집계라 GA4 처리 지연으로 일부 빠질 수 있음을 맨 아래 한 줄로 적어라.

[출력 형식]
- 순수 HTML 조각만 출력하라(<html>, <head>, 마크다운, 코드블록 금지). 모든 스타일은 인라인 style 속성으로.
- 모바일에서 읽기 좋은 1장 분량. 최대 너비 600px, 글자 14~16px, 표는 3~4열 이내.
- 섹션 4개, 제목은 다음과 같이:
  1. 📊 당일 핵심 지표 요약 — 오늘 vs 어제(방문자·세션·PV·평균 체류시간·이탈률, 증감 %), 기기 비율
  2. 🔥 인기 테스트 & 유입 경로 — 잘 터진 페이지/부진 페이지(pagePath 기준), 인스타·유튜브·스레드·검색·직접 유입 해석
  3. 🩺 조회수·수익화 병목 진단 — 유입/회유(체류·이탈)/전환 단계별 병목, 제휴 링크 노출·클릭·CTR 표(affiliate_ctr), 스토리 공유·운세 재방문(engagement_events)
  4. ✅ 내일 당장 실행할 액션 3가지 — 숏츠 주제, 고정댓글 문구, 결과 하단 추천 상품 교체 등 구체적으로

[GA4 데이터]
{json.dumps(data, ensure_ascii=False, indent=2)}
"""


def strip_code_fences(text: str) -> str:
    text = text.strip()
    match = re.search(r"```(?:html)?\s*(.*?)```", text, flags=re.S | re.I)
    if match:
        text = match.group(1).strip()
    return text.replace("```", "").strip()


def generate_report_html(api_key: str, prompt: str) -> tuple[str, str]:
    client = genai.Client(api_key=api_key)
    primary = os.environ.get("GEMINI_MODEL", "").strip() or DEFAULT_MODEL
    models = [primary] + ([FALLBACK_MODEL] if FALLBACK_MODEL != primary else [])
    last_error = None
    for model in models:
        try:
            response = client.models.generate_content(model=model, contents=prompt)
            text = strip_code_fences(response.text or "")
            if text:
                return text, model
        except Exception as error:  # 모델 종료·일시 오류 시 다음 모델 시도
            last_error = error
            print(f"[경고] Gemini 모델 {model} 호출 실패: {error}", file=sys.stderr)
    raise RuntimeError(f"Gemini 보고서 생성 실패: {last_error}")


def fallback_html(data: dict, reason: str) -> str:
    """Gemini가 실패해도 숫자 표는 받아볼 수 있게 만드는 기본 HTML."""

    def table(rows):
        if not rows:
            return "<p style='color:#888'>데이터 없음</p>"
        headers = list(rows[0].keys())
        head = "".join(
            f"<th style='text-align:left;padding:4px;border-bottom:1px solid #ddd'>{html.escape(h)}</th>"
            for h in headers
        )
        body = "".join(
            "<tr>"
            + "".join(
                f"<td style='padding:4px;border-bottom:1px solid #eee'>{html.escape(str(r.get(h, '')))}</td>"
                for h in headers
            )
            + "</tr>"
            for r in rows
        )
        return f"<table style='border-collapse:collapse;font-size:13px;width:100%'><tr>{head}</tr>{body}</table>"

    return (
        "<div style='font-family:sans-serif;max-width:600px'>"
        f"<p style='color:#c00'>AI 보고서 생성에 실패해 원본 수치만 보냅니다: {html.escape(reason)}</p>"
        "<h3>오늘 요약</h3>" + table([data["today_summary"]])
        + "<h3>어제 요약</h3>" + table([data["yesterday_summary"]])
        + "<h3>페이지 TOP 15</h3>" + table(data["top_pages"])
        + "<h3>유입 경로 TOP 10</h3>" + table(data["top_sources"])
        + "<h3>제휴 링크 노출·클릭</h3>" + table(data["affiliate_ctr"])
        + "<h3>참여 이벤트</h3>" + table(data["engagement_events"])
        + "<h3>기기별</h3>" + table(data["devices"])
        + "</div>"
    )


def describe_secrets(user: str, app_password: str) -> None:
    """시크릿 값은 출력하지 않고 형식만 로그에 남긴다."""
    print(
        "[점검] GMAIL_USER: 길이 %d, '@' 포함 %s, gmail.com 주소 %s, 비ASCII 문자 %s"
        % (
            len(user),
            "예" if "@" in user else "아니오",
            "예" if user.lower().endswith(("@gmail.com", "@googlemail.com")) else "아니오",
            "있음" if not user.isascii() else "없음",
        )
    )
    print(
        "[점검] GMAIL_APP_PASSWORD(공백 제거 후): 길이 %d (정상 16), 영문 소문자만 %s, 비ASCII 문자 %s"
        % (
            len(app_password),
            "예" if app_password.isascii() and app_password.isalpha() and app_password.islower() else "아니오",
            "있음" if not app_password.isascii() else "없음",
        )
    )


def send_email(user: str, app_password: str, to_addr: str, subject: str, body_html: str) -> None:
    # 앱 비밀번호는 "abcd efgh ijkl mnop"처럼 공백과 함께 보이므로 공백·줄바꿈을 모두 제거
    user = user.strip()
    app_password = "".join(app_password.split())
    describe_secrets(user, app_password)

    message = MIMEMultipart("alternative")
    message["Subject"] = subject
    message["From"] = user
    message["To"] = to_addr
    message.attach(MIMEText(body_html, "html", "utf-8"))
    recipients = [a.strip() for a in to_addr.split(",") if a.strip()]

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as smtp:
            smtp.login(user, app_password)
            smtp.sendmail(user, recipients, message.as_string())
        return
    except smtplib.SMTPServerDisconnected as error:
        print(f"[경고] 465(SSL) 연결이 끊겨 587(STARTTLS)로 재시도: {error}", file=sys.stderr)

    with smtplib.SMTP("smtp.gmail.com", 587, timeout=60) as smtp:
        smtp.ehlo()
        smtp.starttls()
        smtp.ehlo()
        smtp.login(user, app_password)
        smtp.sendmail(user, recipients, message.as_string())


def main() -> None:
    property_id = require_env("GA4_PROPERTY_ID")
    credentials_json = require_env("GA4_CREDENTIALS_JSON")
    gemini_key = require_env("GEMINI_API_KEY")
    gmail_user = require_env("GMAIL_USER")
    gmail_password = require_env("GMAIL_APP_PASSWORD")
    to_addr = os.environ.get("REPORT_TO_EMAIL", "").strip() or gmail_user

    now = datetime.now(KST)
    report_date = now.strftime("%Y.%m.%d")

    data = collect_ga4_data(property_id, credentials_json)
    today = data["today_summary"]
    users = today.get("activeUsers", 0)
    page_views = today.get("screenPageViews", 0)

    try:
        report_html, model = generate_report_html(gemini_key, build_prompt(data, report_date))
        print(f"[정보] 보고서 생성 모델: {model}")
    except RuntimeError as error:
        report_html = fallback_html(data, str(error))

    subject = f"[사주×심리.zip] {report_date} 일일 리포트 (방문자 {users}명 / PV {page_views})"
    send_email(gmail_user, gmail_password, to_addr, subject, report_html)
    print(f"[완료] {to_addr} 로 발송: {subject}")


if __name__ == "__main__":
    main()

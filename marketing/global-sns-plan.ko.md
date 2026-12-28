# 해외 SNS 마케팅 실행안 (Step 5)

핵심 동선은 **SNS → 무료 테스트 → 결과 → 추천 아이템 → Amazon**입니다. SNS에는 Amazon 링크를 올리지 않습니다.
모든 링크는 `marketing/social-links.csv`에 있고, `node scripts/check-marketing.cjs`가 실제 테스트와 연결되는지 검사합니다.
게시와 예약은 하지 않았습니다.

## 먼저 알아둘 플랫폼 규칙

- **YouTube 쇼츠의 댓글과 설명란 링크는 클릭되지 않습니다.** 고정 댓글에 긴 주소를 넣어도 이동할 수 없습니다. 채널 프로필 링크를 등록하고, 영상 화면에 짧은 주소를 띄우세요. ([YouTube 도움말](https://support.google.com/youtube/answer/13748639))
- **Instagram 캡션 링크도 클릭되지 않습니다.** 프로필 링크나 스토리의 링크 스티커를 씁니다.
- **Instagram 해시태그는 게시물당 5개로 줄었다는 보도**가 여러 곳에 있습니다. 공식 공지는 직접 확인하지 못해, 모든 세트를 5개 이하로 만들었습니다. ([Business Today](https://www.businesstoday.in/technology/news/story/no-more-hashtag-stuffing-instagram-limits-hashtag-usage-to-just-5-per-reel-and-post-507444-2025-12-19))
- Threads와 Facebook은 본문에 링크를 붙일 수 있습니다. Threads는 질문 글을 먼저 올리고 링크는 첫 답글에 다는 방식을 시험해 보세요.

## 1. YouTube 쇼츠 후킹 문구 10개

| ID | 첫 문장 | 연결 테스트 |
|---|---|---|
| YS01 | My 2027 reading called me “Red Rat of the Night Sea.” What does yours say? | `/en/saju-2027` |
| YS02 | Born in January or February? Your Korean zodiac animal might be the year before. | `/en/zodiac` |
| YS03 | Which season of 2027 has main-character romance energy for you? | `/en/soulmate` |
| YS04 | A surprise bonus hits your account. What you do next says a lot. | `/en/money` |
| YS05 | You wake up in 1500s Korea. What’s your job? | `/en/pastlife` |
| YS06 | Your “type” isn’t random. Six questions, and it gets a little too honest. | `/en/ideal-love` |
| YS07 | 50 figures from Korean history. One of them is basically you. | `/en/joseon-me` |
| YS08 | The you at work vs. the you at 11 p.m. How far apart are they? | `/en/persona` |
| YS09 | Koreans have a word for magnetic charm: dohwa. Which kind is yours? | `/en/flirting` |
| YS10 | Someone could open a door for you in 2027. Here’s who to look out for. | `/en/helper` |

YS02는 사이트 계산과 일치합니다. 띠는 음력 설에 바뀌므로 2024년 2월 9일생은 토끼띠, 2월 10일생은 용띠로 나옵니다.

## 2. Instagram Reels 후킹 문구 10개

| ID | 첫 화면 문구 | 연결 테스트 |
|---|---|---|
| IG01 | POV: Korean astrology just gave your love life a season | `/en/soulmate` |
| IG02 | It’s not a red flag. It’s not a green flag. It’s… whatever this is. | `/en/flags` |
| IG03 | Your social battery at 9:07 p.m. on a Friday | `/en/battery` |
| IG04 | Your birthday has a guardian animal. Mine is a little dramatic. | `/en/saju-2027` |
| IG05 | Tell me your birth year and I’ll tell you your Korean zodiac animal | `/en/zodiac` |
| IG06 | Paydays: the saver, the splurger and the “I deserve this” friend | `/en/money` |
| IG07 | The green flag you never notice, according to your love reading | `/en/ideal-love` |
| IG08 | What’s living rent-free in your head at 2 a.m.? | `/en/roman-empire` |
| IG09 | Seoul, Busan, Jeju or Jeonju: which Korean city matches your birthday? | `/en/korea-match` |
| IG10 | Plot twist: you had a whole career in old Korea | `/en/pastlife` |

## 3. Threads 게시글 10개

**TH01 → `/en/saju-2027`**

```text
Western astrology: “You’re a Leo.”
Korean saju: “You are the Red Rat of the Night Sea.”

I know which one I’m putting in my bio. What did you get?
```

**TH02 → `/en/zodiac`**

```text
PSA for January and February babies:

The Korean zodiac year turns over at Lunar New Year, not January 1. You may have been telling people the wrong animal your whole life.

Which one did you think you were?
```

**TH03 → `/en/soulmate`**

```text
A quiz asked me three questions and told me my romantic season is autumn 2027.

So I’m free until September. What season did you get?
```

**TH04 → `/en/persona`**

```text
Your work self and your home self meet at a party.

Do they get along?
```

**TH05 → `/en/money`**

```text
There are two kinds of people on payday:

1. Moves money to savings
2. Already has a tab open

Be honest.
```

**TH06 → `/en/flags`**

```text
My beige flag: I read the entire menu online four days before dinner.

What’s yours? The weirder and more harmless, the better.
```

**TH07 → `/en/ideal-love`**

```text
“I don’t have a type.”

Your last three crushes would like a word.
```

**TH08 → `/en/joseon-me`**

```text
If you’d been born in old Korea, would you be running the palace, writing poetry or getting exiled for having opinions?

I already know my answer.
```

**TH09 → `/en/battery`**

```text
Social battery check. Reply with your number and one word.

I’ll start: 14%, horizontal.
```

**TH10 → `/en/duo`**

```text
Send this to the friend you’d trust to order for you.

Six tiny choices each. See how many you match on. No birthdays, no names.
```

## 4. 15초 대본 4편

화면 문구는 위아래 여백을 두고 중앙에 배치합니다. 결과 화면은 직접 테스트한 실제 화면을 녹화해 쓰세요. 대본의 결과(Red Rat, Autumn)는 사이트에 실제로 있는 예시입니다. “내 결과”라고 말할 때는 본인에게 나온 결과로 바꾸세요. YS01과 TH01, TH03도 같습니다.

### 대본 A · YS01 · 2027 신년운세 (`/en/saju-2027`)

| 시간 | 화면 | 내레이션 |
|---|---|---|
| 0–2초 | 결과 카드 확대 | My 2027 reading called me “Red Rat of the Night Sea.” |
| 2–6초 | 생년월일 8자리 입력 | It’s Korean saju. All you enter is your birth date. |
| 6–11초 | 금전·연애·직업 점수로 스크롤 | You get a guardian, plus your money, love and career for 2027. |
| 11–15초 | 화면 문구 `saju2027.com/en` | It’s free. Tell me who you got. Link’s on my profile. |

### 대본 B · YS02 · 띠의 진실 (`/en/zodiac`)

| 시간 | 화면 | 내레이션 |
|---|---|---|
| 0–2초 | “JAN / FEB BABIES” 큰 글자 | Born in January or February? Your Korean zodiac animal might be the year before. |
| 2–7초 | 달력이 설날로 넘어감 | The animal changes at Lunar New Year, not on January first. |
| 7–11초 | 2024-02-09 토끼, 2024-02-10 용 비교 | February 9, 2024? Rabbit. One day later? Dragon. |
| 11–15초 | 화면 문구 `saju2027.com/en/zodiac` | Check yours. Did you have the right one? |

### 대본 C · YS03 · 소울메이트 (`/en/soulmate`)

| 시간 | 화면 | 내레이션 |
|---|---|---|
| 0–2초 | 네 계절이 빠르게 전환 | Which season of 2027 is your romance era? |
| 2–7초 | 세 가지 질문 화면 | Your birth date, three questions, and saju picks a season. |
| 7–11초 | 결과 “Autumn 2027” | I got autumn. So yes, I’m buying a better coat. |
| 11–15초 | 네 계절 투표 화면 | Spring, summer, autumn or winter? It’s just for fun, but tell me. |

### 대본 D · YS04 · 재물운 (`/en/money`)

| 시간 | 화면 | 내레이션 |
|---|---|---|
| 0–2초 | 입금 알림 느낌의 직접 만든 화면 | A surprise bonus hits your account. What’s your first thought? |
| 2–7초 | 답변 네 개를 하나씩 표시 | Save it? Spend it? Start a side hustle? Pretend you never saw it? |
| 7–11초 | 결과 유형과 점수 | Six questions and you get your money type, plus where it tends to leak. |
| 11–15초 | 화면 문구 `saju2027.com/en/money` | Try it free, then tag the friend with twelve open tabs. |

## 5. 고정 댓글 템플릿

**쇼츠 · 결과 공유형**

```text
Which one did you get? 👇 Drop your result and I’ll reply with your best match.
The free quiz is linked on my channel page. No sign-up. Just for fun.
```

**쇼츠 · 띠 확인형**

```text
Jan/Feb babies, comment the animal you THOUGHT you were 🐇🐉
Then check it: saju2027.com/en/zodiac (link on my channel page)
```

**릴스 · 친구 태그형**

```text
Tag the friend who’d get the most chaotic result 😌 Free quiz in bio.
```

**Threads · 첫 답글형** (링크는 CSV의 해당 TH 링크로 교체)

```text
Here’s the quiz if you want to compare: [TH link]
Free, no sign-up. It’s for fun, so please don’t text your ex over it.
```

답글을 약속하는 문구는 실제로 답할 수 있을 때만 쓰세요.

## 6. Instagram 프로필 소개

```bio
Korean saju, but make it fun ✨
Your 2027 love, money & zodiac readings
Free quizzes · No sign-up
👇 Meet your guardian animal
```

이름란은 `Korean Saju & Zodiac Quizzes`로 두면 검색 키워드가 들어갑니다. 링크는 CSV의 `IGPROFILE`을 등록합니다.

## 7. 해시태그

| 대상 | 세트 (5개 이하) |
|---|---|
| 공통 · 운세 | #koreanastrology #saju #2027predictions #zodiacsigns #personalityquiz |
| 공통 · 연애 | #lovereading #koreanastrology #soulmate #datinghumor #quiztime |
| 미국 | #koreanastrology #astrologytok #newyear2027 #kculture #personalitytest |
| 캐나다 | #koreanastrology #torontolife #vancouverlife #kculture #newyear2027 |
| 영국 | #koreanastrology #uklife #londonlife #kculture #personalityquiz |

지역 태그는 그 지역과 관련 있는 문구나 장면이 있을 때만 씁니다. 해시태그 검색량은 확인하지 않았으므로 2주 뒤 성과로 교체하세요.

## 8. UTM 추적

규칙: `utm_source=채널` · `utm_medium=social` · `utm_campaign=global_2027` · `utm_content=콘텐츠 ID(소문자)`

예시: `https://www.saju2027.com/en/saju-2027?utm_source=youtube&utm_medium=social&utm_campaign=global_2027&utm_content=ys01`

쇼츠와 릴스는 영상별 링크를 직접 누를 수 없습니다. 그래서 영상별 클릭은 측정할 수 없고, 프로필 링크(`YSPROFILE`, `IGPROFILE`)의 유입을 게시일과 비교해야 합니다. 스토리 링크 스티커, Threads, Facebook에서는 콘텐츠별 링크를 그대로 쓰세요. 프로필 링크를 그 주의 대표 테스트로 바꾸면 이동 단계를 줄일 수 있습니다.

## 9. 업로드 시간 (한국 시간, 시작 가설)

| 한국 시간 | 미국 동부 | 미국 서부 | 영국 | 용도 |
|---|---|---|---|---|
| 09:30 | 전날 19:30 | 전날 16:30 | 00:30 | 쇼츠: 미국·캐나다 저녁 |
| 11:00 | 전날 21:00 | 전날 18:00 | 02:00 | 릴스: 북미 저녁 |
| 21:30 | 07:30 | 04:30 | 12:30 | Threads: 영국 점심·미국 동부 아침 |

2027년 3월 14일 북미 서머타임이 시작되면 북미 현지 시각이 1시간 늦어집니다. 영국은 3월 28일부터입니다. 현지 시각을 유지하려면 그날부터 한국 업로드 시간을 1시간 앞당기세요. 이 시간은 시차에 맞춘 출발점이며, 2주 뒤에는 각 채널의 시청자 활동 시간으로 바꿔야 합니다.

## 10. 30일 운영 계획 (2026-12-30 ~ 2027-01-28)

하루 영상 1개를 넘기지 않습니다. 날짜는 한국 시간 기준입니다.

| 날짜 | 주제 | 게시물 |
|---|---|---|
| 12/30 (수) | 새해 운세 | YS01 · TH01 |
| 12/31 (목) | 새해 운세 | IG04 · FB01 |
| 01/01 (금) | 새해 운세 | YS04 · TH05 |
| 01/02 (토) | 새해 운세 | IG06 |
| 01/03 (일) | 새해 운세 | YS02 · TH02 |
| 01/04 (월) | 새해 운세 | IG05 · FB02 |
| 01/05 (화) | 새해 운세 | YS08 · TH04 |
| 01/06 (수) | 연애·관계 | IG03 |
| 01/07 (목) | 연애·관계 | YS03 · TH03 |
| 01/08 (금) | 연애·관계 | IG01 |
| 01/09 (토) | 연애·관계 | **주간 점검** · TH09 |
| 01/10 (일) | 연애·관계 | YS05 · FB03 |
| 01/11 (월) | 연애·관계 | IG10 · TH08 |
| 01/12 (화) | 연애·관계 | YS07 |
| 01/13 (수) | 성격·한국 문화 | IG02 · TH06 |
| 01/14 (목) | 성격·한국 문화 | YS06 |
| 01/15 (금) | 성격·한국 문화 | IG07 · TH07 |
| 01/16 (토) | 성격·한국 문화 | **주간 점검** · 1~2주 상위 훅 1개 재제작 |
| 01/17 (일) | 성격·한국 문화 | YS09 |
| 01/18 (월) | 성격·한국 문화 | IG08 · TH10 |
| 01/19 (화) | 성격·한국 문화 | YS10 |
| 01/20 (수) | 성격·한국 문화 | IG09 |
| 01/21 (목) | 성과 상위 확대 | 상위 쇼츠 변형 A(첫 문장만 교체) |
| 01/22 (금) | 성과 상위 확대 | 상위 릴스 변형 A(첫 화면만 교체) |
| 01/23 (토) | 성과 상위 확대 | **주간 점검** · 상위 Threads 글에 답글 이어 쓰기 |
| 01/24 (일) | 성과 상위 확대 | 상위 테스트 1개로 새 쇼츠(대본 구조 재사용) |
| 01/25 (월) | 성과 상위 확대 | 상위 테스트 1개로 새 릴스 |
| 01/26 (화) | 성과 상위 확대 | TH02 재게시(설날 2/7 앞두고 띠 기준 안내) |
| 01/27 (수) | 성과 상위 확대 | 설날용 띠 콘텐츠 촬영: YS02 변형 |
| 01/28 (목) | 성과 상위 확대 | **30일 결산** · 유지·중단·확대 결정 |

### 매주 확인할 것

1. GA4 보고서 → 획득 → 트래픽 획득에서 `global_2027` 캠페인의 세션을 봅니다.
2. `python scripts/funnel_report.py --day YYYY-MM-DD --lang en`으로 시작률과 완료율을 봅니다.
3. 세션이 30회 미만인 콘텐츠는 판단을 미룹니다.
4. 조회수는 높고 유입이 낮으면 행동 유도를, 유입은 높고 시작률이 낮으면 영상과 테스트의 약속이 맞는지를 고칩니다.

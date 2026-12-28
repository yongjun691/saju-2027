# Amazon 설정과 상품 연결 안내 (Step 4)

2026-12-28에 Amazon 공식 페이지를 확인해 정리했습니다. 공식 도움말 일부는 저작권 표기가 2025년까지라 화면 문구가 조금 다를 수 있습니다.

## 결론

1. 미국 계정의 **OneLink에서 캐나다·영국·독일·프랑스·이탈리아·스페인**을 켭니다. 이 6개국은 미국 스토어 ID 하나로 연결할 수 있습니다.
2. Vercel에 `AMAZON_LINK_MODE=onelink`를 넣고 `AMAZON_TAG_CA`, `AMAZON_TAG_GB`는 비워 둡니다.
3. 캐나다·영국 현지 계정은 해당 국가의 클릭이 충분히 쌓인 뒤 검토합니다. 별도 계정에는 별도 심사와 정산 기준이 따라옵니다.

## 공식 문서에서 확인한 내용

| 항목 | 내용 |
|---|---|
| 미국 계정의 해외 범위 | 캐나다와 EU5(영국·독일·프랑스·이탈리아·스페인)는 미국 스토어 ID 하나로 가능합니다. **자동 적용이 아니라 OneLink에서 국가를 선택해야 합니다.** [공식 FAQ](https://affiliate-program.amazon.com/help/node/topic/G4CL4623QZAVGV7A) |
| 현지 계정이 필요한 나라 | 일본·싱가포르·네덜란드·사우디아라비아·폴란드·스웨덴·호주. [공식 FAQ](https://affiliate-program.amazon.com/help/node/topic/G84KVZ7BTNXHF4UH) |
| OneLink 목록에 없던 나라 | 벨기에·아일랜드·브라질·멕시코·인도 등은 확인한 문서에 없습니다. 이 방문자는 미국 스토어로 갑니다. |
| 유럽 직접 가입 | 유럽 약관 하나가 영국·독일·프랑스·이탈리아·스페인·네덜란드·폴란드·스웨덴·벨기에·아일랜드 사이트를 다룹니다. [EU 약관](https://affiliate-program.amazon.co.uk/help/operating/agreement) 다만 영국 도움말은 수익을 낼 나라마다 계정이 필요하다고 안내합니다. |
| 상품 매칭 | 기본값은 Close match입니다. Exact match와 Do not redirect도 있습니다. 비슷한 상품이 없으면 상품명 검색으로 보낸다는 설명과 이동하지 않는다는 설명이 같은 문서에 함께 있어, 실제 동작은 `Check Matching Products`로 확인해야 합니다. |
| 지원 링크 | Amazon 전체 링크와 Amazon 단축 링크. **다른 회사의 단축 링크는 지원하지 않습니다.** 검색 결과 링크(`/s?k=`)의 지원 여부는 문서에 없습니다. |
| 정산 | 나라별로 최소 금액을 각각 채워야 합니다. 미국은 계좌 입금·기프트카드 $10, 수표 $100(수수료 $15)이고 월말 기준 약 60일 뒤 지급됩니다. [정책](https://affiliate-program.amazon.com/help/operating/policies) |
| 계정 유지 | 가입 후 180일 안에 적격 판매 3건이 필요합니다. 본인 구매는 제외됩니다. [심사 안내](https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM) |

확인하지 못한 항목: 한국 거주자의 계좌 입금 지원 여부, 미국 카테고리별 수수료율. 두 항목 모두 로그인 후 화면에서 확인해야 합니다.

## 모바일과 딥링크

- 일반 `https://www.amazon.com/...` 링크를 씁니다. 앱 연결은 휴대폰이 결정하고, 앱이 열리지 않으면 웹페이지가 열립니다. `amzn://`, `intent://` 같은 강제 앱 호출은 쓰지 않습니다.
- Instagram·Threads·YouTube 인앱 브라우저가 같은 화면에서 Amazon을 열 수 있습니다. 뒤로 왔을 때 테스트 결과를 다시 보여 주도록 했습니다. 적용 범위는 `screen.tsx`와 `solo.tsx`를 쓰는 테스트이며, `korea-match`, `joseon-me`, `mbti`, `daily`는 제외입니다.
- 실제 휴대폰의 인앱 브라우저에서는 아직 시험하지 않았습니다.
- **LinkTwin은 적용하지 않았습니다.** 회사는 Amazon 인증 파트너라고 주장하지만 Amazon 쪽 근거를 찾지 못했습니다. OneLink가 외부 단축 링크를 지원하지 않는 점, 클릭 출처를 가리는 중간 이동을 금지한 정책과도 충돌할 위험이 있습니다.

## 링크 속성: `noreferrer` 제거

Amazon 링크는 `target="_blank"`와 `rel="nofollow sponsored noopener"`를 씁니다. `noreferrer`는 2026-12-28에 운영자 결정으로 뺐습니다.

미국 정책 Participation Requirements 6(v)는 Amazon이 클릭 출처를 합리적으로 확인할 수 없게 숨기는 행위를 금지합니다. 정책에 `noreferrer`가 직접 나오지는 않지만, 이 속성은 출처 전달을 막으므로 제거했습니다. 이제 브라우저 기본 설정에 따라 사이트 도메인이 Amazon에 전달됩니다. `noopener`의 보안 역할은 그대로입니다.

설정 위치는 `src/utils/affiliateLink.ts` 한 곳입니다.

## 직접 해야 하는 설정

### 1. 사이트와 세금·지급 정보

1. [Associates Central](https://affiliate-program.amazon.com)에 로그인합니다.
2. 오른쪽 위 **이메일 주소 → Account Settings**로 갑니다.
3. **Edit your website list**에서 `https://www.saju2027.com`이 있는지 확인하고, 없으면 추가합니다.
4. **View/Provide Tax Information**에서 세금 인터뷰를 완료합니다.
5. 같은 화면에서 지급 방법을 확인합니다. 한국 계좌를 선택할 수 없다면 기프트카드나 수표 조건을 확인하세요.

### 2. OneLink

1. 위쪽 메뉴 **Tools → OneLink**를 엽니다.
2. **Get Started**를 누릅니다.
3. Canada, United Kingdom, Germany, France, Italy, Spain을 선택합니다. 이미 선택된 나라는 그대로 둡니다. 오류가 나면 잠시 뒤 다시 시도합니다.
4. 상품 매칭은 기본값 **Close match**로 시작합니다. 링크를 등록한 뒤 **Check Matching Products**로 확인합니다.
5. **Account Settings**에서 나라별 세금과 지급 정보가 비어 있지 않은지 확인합니다.
6. 이미 현지 계정이 있다면 **Account Settings → Link Store IDs**에서 연결하고 **Default Tracking IDs**에서 나라별 기본값을 정합니다. 영국 도움말에는 **Tools → OneLink → Update Settings** 경로로 나옵니다.

### 3. Vercel

프로젝트 → **Settings → Environment Variables**에서 Production과 Preview에 추가한 뒤 다시 배포합니다.

| 변수 | OneLink 방식 (권장) | 국가별 계정 방식 |
|---|---|---|
| `AMAZON_LINK_MODE` | `onelink` | `local` 또는 비움 |
| `AMAZON_TAG_US` | 비움 (`saju2027-20` 사용) | 비움 |
| `AMAZON_TAG_CA` | 비움 | 캐나다 계정의 Tracking ID |
| `AMAZON_TAG_GB` | 비움 | 영국 계정의 Tracking ID |

두 방식은 동시에 작동하지 않습니다. `onelink`이면 현지 ID가 있어도 무시합니다. 미국 ID를 다른 나라 칸에 넣으면 무시하고 미국 스토어로 보냅니다. 한국과 국가 미확인 접속은 어느 방식에서도 링크를 받지 않습니다.

## 실제 상품 연결

관리 파일은 [catalog/amazon-products.csv](../catalog/amazon-products.csv)입니다. 상품 30종 × 미국·캐나다·영국 = 90행입니다.

우선순위는 1980~2008년 생일 3,531개로 계산한 카드 노출 빈도 순입니다. **미국 1~10위만 연결해도 결과의 91%에 상품 링크가 하나 이상 나옵니다.** OneLink 방식이면 미국 행만 채우면 됩니다.

1. amazon.com에 Associates 계정으로 로그인하고 `search_keyword`로 검색합니다.
2. 직접 확인합니다: 약 $15~35, 별점 4.4 이상, 리뷰 500개 이상, Prime 대상, 카드 제목과 설명에 맞는 상품.
3. 페이지 위 SiteStripe에서 **Full Link**를 복사합니다. `amzn.to` 단축 링크는 검사에서 거부됩니다.
4. CSV 해당 행에 입력합니다.
   - `sitestripe_url`: 복사한 전체 링크
   - `criteria_checked`: `yes` (2번 조건을 직접 확인함) 또는 `owner-approved` (확인 없이 운영자가 사용을 승인함)
   - `checked_on`: `2026-12-30` 형식
   - `status`: `verified`
5. Excel에서는 **CSV UTF-8(쉼표로 분리)**로 저장합니다.
6. 프로젝트 폴더에서 실행합니다.

```powershell
node scripts/amazon-catalog.cjs check
```

```powershell
node scripts/amazon-catalog.cjs publish
```

`check`는 스토어, 상품 주소, Tracking ID, 확인 항목을 검사합니다. `publish`는 `verified` 행만 `src/data/amazonListings.ts`에 기록합니다. 이후 빌드와 배포를 하면 화면에 나옵니다.

**별점과 리뷰 수는 파일에 적지 마세요.** 정책 6(t)는 API 없이 별점과 리뷰를 표시하거나 사용하는 것을 제한합니다. 그래서 숫자 대신 직접 확인했다는 표시와 날짜만 기록합니다. 상품 이미지는 사용 허가가 있는 파일만 `/images/` 아래에 두고, 없으면 `image_path`를 비워 기본 그림을 씁니다.

## 2026-12-28 직접 링크 9개

운영자 결정에 따라 우선순위 1~10위 중 6번 화병을 뺀 9개는 SiteStripe 대신 `https://www.amazon.com/dp/ASIN?tag=saju2027-20` 형식을 씁니다. ASIN은 검색 결과에서 가져왔고 상품 페이지의 가격, 재고, 별점, 옵션은 확인하지 않았습니다. 그래서 `yes`가 아니라 `owner-approved`로 기록했습니다. 배포 전에 관리표 `notes`의 확인 항목을 보고, 맞지 않는 상품은 `status`를 `draft`로 되돌린 뒤 `publish`를 다시 실행하세요.

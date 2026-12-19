# Year-End Ticket — 2026 연말 영수증 · 2027 새해 탑승권 카드 메이커

무료 웹툴 4호(공유형 감성 미니 웹툴). 설치·빌드·외부 API 없이 `index.html` + `app.js` 두 파일로 동작합니다.
모든 카드는 Canvas API로 브라우저 안에서만 그려지고, 입력 내용은 서버로 전송되지 않습니다.

- 라이브: https://jaeyoon409.github.io/Landing-portfolio/web-tools/year-end-ticket/
- 원본: `web-tools/year-end-ticket/` (`index.html`, `app.js`, `og-cover.png`)
- 배포본: `deploy/site/web-tools/year-end-ticket/` → `bash deploy/publish.sh`
- 테스트: `python3 web-tools/_build/test_year_end_ticket.py [url]` (결과 `web-tools/_build/year_end_ticket_test.json`)
- OG 커버 렌더러: `python3 web-tools/_build/render_og_year_end_ticket.py`

## 벤치마킹 메모 (2026-12-19 조사)

연말 시즌(2026-12-19)에 실제로 검색되는 경쟁 도구들의 구성·공유 포맷을 비교해 차별점을 잡았습니다.

| 참고한 서비스 | 눈에 띈 점 | 우리 툴에 반영한 것 / 다르게 간 것 |
|---|---|---|
| Receiptify (`receiptify.herokuapp.com`) | Spotify 로그인 후 TOP 10 트랙을 영수증으로. 얇은 감열지, 주문번호·합계·바코드, PNG 다운로드 | 로그인·계정 연동 없이 **직접 항목을 적는** 영수증(계정 연결 불필요). 2026년 버전은 '올해 결산' 문구와 스탬프·절취선 톱니까지 |
| 2026 연말결산 영수증 — 앱팩 (`receipt-2026.pages.dev`) | 4가지 용지색, 소비·감정·직장인 등 6개 프리셋, 금액/지수/횟수 단위, 9:16·4:5 저장, 항목 12개 | 프리셋 3종(대학생·직장인·자취) + 항목 2~6개 + 점수 합계 자동 계산. 테마를 단순 용지색 4종이 아닌 **배경·용지·잉크·스탬프까지 묶은 에디토리얼 팔레트 4종**으로 차별화 |
| Year Picks (`recapreceipt.com`) | 노래·영화·책·소비 등 카테고리 9종을 고정 슬롯에 채우는 방식, 누적 발행 수 표시 | 자유 입력형이라 항목 이름·횟수·점수를 무엇이든 넣을 수 있음. 발행 수 카운터는 서버가 필요해 제외 |
| Moshicam Receipt Maker (`moshi.cam/receipt-maker`) | 감열 폰트 2종, 용지 4색, 사진 4장 열전사 인화, QR/바코드, 1080×1920·1080×1080 | 사진 인화 대신 **4가지 테마 + 총평(serif) + 원형 스탬프**로 '종이 영수증 그 이상'의 편집 디자인. QR은 서버가 필요해 제외, 장식용 바코드는 시드 기반으로 생성 |
| Boarding Pass to 2027 (`officetemplatesonline.com`) | 크림빛 탑승권 + 코발트 배경, 2026(작게)→2027(크게), 권장: 실제 항공사명·예약번호 넣지 말 것 | FROM 2026 → TO 2027 큰 세리프 숫자 + 점선 항로·종이비행기, 유사 디자인. 좌석·게이트·탑승시간·키워드 3개까지 입력 |
| Vibe Slip (`vibeslip.app`), MapMoment (`mapmoment.app`) | 항공사 브랜드가 있어 보이는 IATA 스타일 탑승권, 9:16·4:5·1:1, 실제 항공편/QR | 실제 항공사명·QR 없이 **Solo Studio Airways · SS 2027** 가상 브랜드 + 한국어/영어 문구 토글. 9:16·4:5 두 비율만 단순하게 |

공통 트렌드(LP·SEO 관점): 로그인 없이 한 화면, 실시간 미리보기, 9:16/4:5 PNG, 4가지 종이색, 프리셋. 우리 차별점: **영수증 + 탑승권을 한 툴에서 모드 탭으로** 제공, 4가지 **테마**(배경까지 포함), **한국어/English 즉시 전환**, 스탬프·바코드·절취선 등 Canvas로 직접 그린 인쇄물 질감, 상태 링크 공유(`#c=…`).

## 기능

| 모드 | 입력 | 카드에 그려지는 것 |
|---|---|---|
| 2026 연말 영수증 | 이름(선택), 기준 날짜, 항목 2~6개(항목명·횟수/시간·점수), 한 줄 총평. 프리셋 3종 | 톱니 절취선 감열지, `2026` 세리프 대제목, 영수증번호(이름·총평·날짜 시드), 고객명·품목수, 점선 리더 항목표, 합계(점수 자동 합산), 총평, 시드 기반 바코드, 회전 원형 스탬프(`결산필`/`SETTLED`) |
| 2027 새해 탑승권 | 탑승객, 한 줄 다짐, 키워드 3개, 탑승 날짜·시간, 좌석, 게이트 | 2026 → 2027 대형 세리프 + 점선 항로·비행기, PERFORATION(노치·절단선) 탑승권 본권+스텁, FIRST CLASS 필, 탑승객·날짜·탑승·좌석·게이트, 키워드 칩 3개, 스텁 좌석·게이트·바코드, 스탬프(`HAPPY NEW YEAR 2027`), 배경 대형 외곽선 `2027` |

- 테마 4종: Warm Paper / Midnight Navy / Sage Linen / Espresso Cream (카드 배경·용지·잉크·강조색·스탬프·그림자 전체가 바뀜)
- 비율 2종: 스토리 9:16 = **1080×1920**, 피드 4:5 = **1080×1350** PNG (Canvas → `toBlob('image/png')`, 파일명 `year-end-receipt-2026-1080x1920-warm.png` 형식)
- 언어: 한국어 / EN 토글 — 카드 문구 전체와 UI 라벨 전환. 아직 아무것도 고치지 않았으면 예시 문구도 함께 전환, 직접 고친 내용은 유지
- 공유: 공유 문구 복사(총점·총평·링크 포함), 링크 복사(`#c=`에 상태 전체 base64url 인코딩 → 열면 그대로 복원)
- SEO: title/description/canonical/OG(1200×630 `og-cover.png`)/twitter card, JSON-LD `WebApplication` + `FAQPage`, h1 1개, 안내 3단계·FAQ 6문항·제작자 링크 섹션
- 접근성·견고성: 모든 입력에 라벨/aria-label, 캔버스 aria-label 동적 갱신, 키보드 포커스 링, `prefers-reduced-motion`, 외부 폰트 CDN이 막혀도 시스템 폰트로 정상 렌더
- 파일: `index.html`(마크업·CSS), `app.js`(테마·i18n·프리셋·Canvas 렌더러·상태·이벤트), `og-cover.png`

## 카드 서명(크리에이터 연결)

- 카드 하단 아주 작은 서명: `made by solo studio — 2027 slow days planner`
- 본문 하단 크리에이터 섹션: 2027 Slow Days Digital Planner(Gumroad), 크몽 노션 템플릿 `#939765`, 무료 계산기 2·3호 등으로 자연 연결

## 검증 (2026-12-19)

`python3 web-tools/_build/test_year_end_ticket.py` → **73/73 통과** (로컬 file:// 기준, 라이브 URL 인자를 주면 배포본 재검증)
- 초기 상태·테마 4종 전환(픽셀·배경 변경)·모드 전환·비율 전환(캔버스 1080×1920 ↔ 1080×1350)·다운로드 라벨
- EN/KO 토글(깨끗한 상태에서 예시 문구 교체, 편집 후에는 내용 유지)
- 항목 추가/삭제(6개 상한·2개 하한, 버튼 비활성화)·프리셋
- PNG 다운로드 4조합(영수증/탑승권 × 스토리/피드): PNG 시그니처·실제 해상도·파일 크기·파일명 확인
- 공유 문구·링크 클립보드 복사, `#c=` 링크 새 페이지 복원(모드·테마·비율·탑승권 필드·캔버스 크기)
- 모바일 390px·320px 가로 오버플로 없음, 미리보기 우선 배치, 탭 전환, 모바일 PNG 다운로드
- 외부 네트워크 차단(오프라인 폰트 폴백) 상태에서도 JS 오류 없이 렌더
- 콘솔 오류 0, 실패 요청 0

검수 스크린샷: `web-tools/screenshots/year-end-ticket-*.png`

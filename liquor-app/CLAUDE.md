# 오늘술상 (Drinking Table) 작업 안내

> **옮김 (2026-12-26):** 앱은 `vmo940417/oneul-sulsang` 저장소(https://vmo940417.github.io/oneul-sulsang/)에서 작업합니다. 이 폴더의 `index.html`·`install.html`·`sw.js`는 이사 안내용이며, 아래 내용과 `tests/`는 옮기기 전 기록입니다.

정적 PWA. 구글 플레이스토어 출시 예정. 답변은 한국어.

## 브랜치와 배포
- 작업 브랜치: `claude/alcohol-info-search-app-ogyv20`
- 푸시하면 GitHub Pages가 https://vmo940417.github.io/vmo/liquor-app/ 에 배포
- 배포 확인: `gh api "repos/vmo940417/vmo/actions/runs?per_page=1"`
- 앱 파일을 바꾸면 `sw.js`의 CACHE와 `app.js`의 APP_VERSION 번호를 함께 올림 (현재 v379)
- 새 스크립트·데이터 파일은 `index.html`과 `sw.js`의 SHELL 목록에 추가

## 검사 (저장소 루트에서 둘을 병렬 실행)
- `NODE_PATH=$(npm root -g) node liquor-app/tests/regress.js` (v370: 77/77)
- `NODE_PATH=$(npm root -g) node liquor-app/tests/label-ocr.test.js` (46/46)
- `open.er-api.com`, `cdn.jsdelivr.net` 차단 메시지는 정상

## 구조
- 해시 라우트. 뒤로 가기는 항상 직전 화면. 단, 화면을 누르지 않고 이어서 네 번 누르면 앱 종료 (v374, `BACK_EXIT`)
- 번역(`i18n-dict.js`)은 텍스트 노드가 정확히 일치할 때 적용. 5개 언어(ja, en, fr, it, zh)
- `taste.js`: 일반적인 맛 자료. 확실하지 않으면 표시하지 않음
- 탭 이름: 음식 먼저 · 술 먼저 · 내 셀러

## 규칙
- 평점이나 테이스팅 노트를 지어내지 않음. 매체 점수(Vivino·Parker 등) 근사치는 v377에서 모두 삭제, 다시 넣지 않음
- 플레이스토어: 대상 연령은 성인(18세 이상), 콘텐츠 등급 설문에 주류 표시. 병 사진(`photos/`)은 사용자가 직접 찍은 것
- API 키를 채팅으로 받지 않음
- 요청 없이 PR을 만들지 않음

## 남은 선택 과제 (요청할 때만)
- 빈 상세 채우기 2단계는 v371에서 완료 (`data-notes-3.js`, 출처 링크 포함). 일본어·영어 번역은 `i18n-notes3.js`(v372), 프랑스어·이탈리아어·중국어는 영어로 표시. 설명 문구를 고치면 번역도 함께 고침
- 자동 설명(`autoDesc`)의 외국어 문장은 `i18n-auto.js`(v373)가 산지·종류·생산자를 따로 번역해 만듦. 새 술에 처음 나오는 산지·종류·한글 생산자가 있으면 이 파일에 `한국어|日本語|English`로 추가하고, 확실하지 않은 표기는 넣지 않음 (모르는 말은 문장에서 빠짐)
- 기본 정보 칸(`kvRows`)의 외국어 값은 `i18n-auto.js`의 `AutoInfo`(v374)가 만듦. 모르는 말이 하나라도 있으면 원문을 그대로 보여 줌. 이 칸에서만 쓸 번역은 `I` 목록에 값 통째로 추가. 직접 쓴 설명(`desc`)의 번역은 `i18n-notes3.js`의 `HAND`에 원문 그대로를 키로 넣으므로 설명을 고치면 함께 고침
- 번역 원어민 검수, 탭 이동을 뒤로 가기 기록에서 제외
- 개인정보 처리방침 연락처, 플레이스토어 TWA·도메인, 사진 인식 중간 서버
- 미확인: 휴대폰 공유 목록 표시, 카카오톡 카드 전송

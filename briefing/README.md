# 브리핑 모아보기 PWA

Google Apps Script 웹 앱(`브리핑 모아보기`)을 크롬에서 독립형 앱(PWA)으로 설치해 사용할 수 있도록 만든 래퍼 패키지입니다.

## 포함된 파일
- `index.html`: 전체 화면 `iframe` 래퍼 및 서비스 워커 등록
- `manifest.json`: PWA 메타데이터 및 다크 테마(`#0f172a`) 설정
- `sw.js`: 정적 리소스 캐싱 및 Apps Script 네트워크 패스스루
- `icon.svg`: 앱 아이콘

## 배포 방법
1. GitHub Pages 또는 Cloudflare Pages 저장소의 `briefing/` 폴더에 위 파일들을 업로드합니다.
2. 배포된 URL을 크롬으로 엽니다.
3. 메뉴(`⋮`) → **홈 화면에 추가** → **설치**를 선택합니다.

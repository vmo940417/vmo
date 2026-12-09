# 왜 움직여 — 정적 웹앱판

안드로이드판(`android/`)과 완전히 같은 분석 로직을 쓰는 **서버 없는** 버전이다.
설치도, 터미널도, 파이썬도 필요 없다 — 브라우저에서 URL 하나 열면 끝이다.

## 구조

```
webapp/
  index.html       화면 (안드로이드판과 거의 동일, 다크 테마 단일 페이지)
  tables.js        피어/가격표 (파이썬에서 생성, 안드로이드판과 공유)
  attribution.js   등락률 분해 · 뉴스 점수 (안드로이드판과 동일, IO 없음)
  llm-prompt.js    LLM 프롬프트 구성/파싱 (안드로이드판과 동일, IO 없음)
  bridge.js        통신 계층 — 아래 "CORS" 참고
  krx.js           KRX 공매도 수집 (비동기 포트)
  naver.js         네이버 금융 수집 (비동기 포트)
  app.js           오케스트레이션 (비동기 포트)
  api/
    proxy.js       CORS 우회용 서버리스 함수 (Vercel)
```

`tables.js`/`attribution.js`/`llm-prompt.js`는 안드로이드판 파일을 그대로 복사한
것이다(IO가 없어 통신 방식이 달라져도 안 바뀐다). `naver.js`/`krx.js`/`app.js`는
안드로이드판의 동기(Native 브리지) 호출을 전부 비동기(fetch 기반)로 포트한
것 — 파싱/분석 로직 자체는 동일하다.

## 왜 서버리스 함수가 하나 필요한가 (CORS)

네이버/KRX/Anthropic API 는 브라우저가 다른 사이트에서 직접 호출하는 걸
CORS 로 막는다. 안드로이드판은 이걸 코틀린 네이티브 HTTP 브리지로 우회했다
(네이티브 호출은 CORS 의 제약을 안 받는다). 여기서는 같은 역할을
`api/proxy.js`(서버 쪽에서 요청을 대신 보내는 서버리스 함수 — 서버 대 서버
호출은 CORS 가 안 걸린다)가 한다. `bridge.js`가 이 프록시를 호출하는
얇은 클라이언트다.

`api/proxy.js`는 **허용된 호스트로만** 요청을 중계한다(네이버/KRX/Anthropic
도메인뿐) — 아무 URL 이나 돌려주는 열린 프록시가 되지 않도록.

Claude API 키는 사용자가 설정 창에 직접 입력하고, 그 키는 이 브라우저의
localStorage 에만 저장된다 — 프록시는 요청을 그대로 전달만 할 뿐 키를
저장하거나 들여다보지 않는다.

## 배포 (Vercel)

정적 파일 + 서버리스 함수를 한 번에 호스팅할 수 있는 곳이 필요하다
(GitHub Pages 는 정적 파일만 되고 서버리스 함수는 안 된다). Vercel 이 가장
설정이 간단하다.

1. https://vercel.com 에 가입하고 "Add New… → Project" 선택
2. 이 저장소(GitHub)를 연결
3. **Root Directory** 를 `webapp` 으로 지정 (중요 — 저장소 루트가 아니라
   이 폴더를 프로젝트 루트로 잡아야 한다)
4. Framework Preset 은 "Other" 로 두면 된다(빌드 단계 없음, 그대로 정적 서빙)
5. Deploy

끝나면 `https://<프로젝트명>.vercel.app` 같은 URL 이 생긴다. 이후 이
브랜치/저장소에 푸시할 때마다 자동으로 다시 배포된다.

### 로컬에서 미리 보기

Vercel CLI 가 있으면 `api/` 서버리스 함수까지 포함해서 로컬로 띄워볼 수 있다.

```bash
npm i -g vercel
cd webapp
vercel dev
```

### 다른 정적 호스팅(Netlify 등)을 쓰고 싶다면

`api/proxy.js` 는 Vercel 서버리스 함수 규약(`module.exports = async (req, res) => {...}`)
으로 되어 있다. Netlify Functions 는 폴더 위치(`netlify/functions/`)와 핸들러
시그니처가 달라서 그대로는 안 돌고, `bridge.js`의 `PROXY_URL` 과 함께 손을
봐야 한다.

## 공매도(KRX)에 대해

KRX Data Marketplace 개편 이후 개별종목 공매도는 로그인 세션이 없으면
항상 실패한다(`수집 실패` 카드에 사유가 남는다) — 안드로이드판과 동일한
제약이고, 이 웹앱판에서 새로 생긴 문제가 아니다. 없어도 시세·뉴스·수급·
등락률 분해 등 나머지 분석은 그대로 나온다.

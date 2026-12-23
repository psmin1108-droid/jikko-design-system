# JIKKO Design System 사이트

직코(JIKKO) 디자인 시스템 문서 사이트. 빌드 과정이 없는 정적 HTML/CSS/JS이며 GitHub Pages로 배포한다.

- 저장소: `psmin1108-droid/jikko-design-system` (`main` 브랜치, 최상위 폴더가 그대로 배포됨)
- 배포 주소: https://psmin1108-droid.github.io/jikko-design-system/
- 사용자와의 대화는 한국어로 한다.

## 처음 받는 컴퓨터에서

```bash
git clone https://github.com/psmin1108-droid/jikko-design-system.git
```

```bash
cd jikko-design-system && python3 -m http.server 4173 --bind 127.0.0.1
```

`http://localhost:4173` 에서 확인한다. Node.js나 패키지 설치는 필요 없다. 빌드 도구(Next.js, Astro 등)를 도입하지 않는다.

## 수정해서 배포하기

1. 파일을 고친다.
2. CSS나 JS를 고쳤으면 캐시 버전을 갱신한다: `python3 tools/bump-version.py`
3. 로컬 서버에서 화면을 확인한다.
4. 커밋하고 `main`에 올린다. 1분쯤 뒤 배포 주소에 반영된다.

올리려면 그 컴퓨터에 이 저장소의 쓰기 권한이 있어야 한다. 저장소 소유자 계정으로 GitHub에 로그인하거나(`gh auth login`, GitHub Desktop), 소유자가 Settings › Collaborators에서 다른 계정을 초대하거나, 컴퓨터마다 Deploy key를 따로 등록한다. 비밀번호나 토큰은 사용자가 직접 입력한다. 커밋과 올리기는 사용자가 요청했을 때만 한다.

## 사용자가 정한 규칙 (반드시 지킨다)

- 섀도우(그림자)를 쓰지 않는다. 깊이는 색 면으로 만든다.
- 그라데이션은 한 페이지에서 한 섹션에만 쓴다. 나머지는 단색.
- 글자 앞 도트(불릿 장식)를 넣지 않는다.
- 줄바꿈은 모든 텍스트에 적용한다. 가로로 긴 줄을 만들지 않고, 줄바꿈으로 맥락이 끊기지 않게 문장·구절 단위로 나눈다.
- 이미지는 잘리더라도 원본 비율을 유지한다. 찌그러뜨리지 않는다.
- 본문은 가운데 정렬. 오른쪽 "ON THIS PAGE" 목차는 두지 않는다.
- 헤더 로고는 영문 로고만 쓴다. 한글 로고와 "Design System" 문구는 넣지 않는다.
- 그래픽은 맥락이 이어지는 것만 쓴다.
- 썸네일은 사용자가 따로 전달한다. 자리만 잡아 두고 다른 그림으로 채우지 않는다.
- 문서 어투는 "~합니다"체.
- 사용자가 요청하지 않은 `.md` 파일을 만들지 않는다.

## 구조

| 경로 | 내용 |
|---|---|
| `index.html` | Overview(홈) |
| `brand/` | Keyword, Logo, Color, Character, Pattern, Graphic |
| `foundations/` | Color, Typography, Spacing, Radius · Elevation, Layout, Iconography, Pattern Graphic |
| `components/` | UI 컴포넌트 17종 |
| `templates/` | Landing Page PC·Mobile, Banner. `templates/preview/landing.html`이 실제 랜딩 템플릿 |
| `_template.html` | 새 문서 페이지의 골격 |
| `assets/css/tokens.css` | 디자인 토큰(Figma 변수). 색·글자·간격은 이 변수를 쓴다 |
| `assets/css/docs.css` | 문서 사이트 공통 레이아웃과 스킨 |
| `assets/css/home.css`, `brand.css`, `foundations.css` | 섹션별 스타일 |
| `assets/css/ui/*.css` | 실제 UI 컴포넌트 스타일(`jk-` 접두사) |
| `assets/css/templates/*.css` | 템플릿 스타일(`jt-` 접두사) |
| `assets/js/site.js` | 사이드바·상단바·푸터 삽입, 줄바꿈 처리, 썸네일 채우기, 이전·다음 이동 |
| `assets/img/thumbs/` | 썸네일을 넣는 곳 |

## 작업할 때 알아 둘 것

- **새 페이지**: `_template.html`을 복사하고 `<html>`의 `data-root`(사이트 루트까지의 상대경로)와 `data-page`를 맞춘 뒤, `assets/js/site.js`의 `NAV` 배열에 같은 경로로 추가한다. 사이드바는 `NAV`에서 만들어진다.
- **경로**: 모든 링크와 이미지 경로는 상대경로로 쓴다. 배포 주소가 하위 폴더(`/jikko-design-system/`)라 `/`로 시작하는 경로는 깨진다. 파일 이름의 대소문자도 정확히 맞춘다.
- **줄바꿈 처리**: `site.js`의 `applyWrap()`이 본문의 글 덩어리마다 한 줄 길이 상한과 문장 단위 묶음을 건다. 실제 UI 데모(`jk-`, `jt-`), 코드, 입력 요소는 제외된다. 큰 제목처럼 줄 위치를 직접 정해야 하는 곳은 `<br>`을 넣는다. `<br>`이 들어간 문단은 자동 처리에서 빠진다.
- **썸네일**: `class="thumb-slot" data-thumb="이름"` 자리에 `assets/img/thumbs/이름.png`(jpg, webp 가능)를 넣으면 자동으로 채워진다. 권장 크기 800×500.
- **서체**: 본문은 Pretendard, 브랜드 슬로건과 배너는 태백체. 둘 다 jsDelivr CDN에서 불러온다.
- **브랜드 가이드와 웹 토큰의 차이**: Brand 섹션은 브랜드 가이드 값(옐로우 `#FECE00`, 블랙 `#09141F`)을, 나머지는 웹 토큰 값(`#FFE36A`, `#2D2D2D`)을 쓴다. 어느 쪽으로 맞출지는 사용자가 아직 정하지 않았다.
- **원본 디자인**: Figma 파일이 기준이다. 링크는 공개 저장소에 적지 않았으니 필요하면 사용자에게 요청한다.
- **랜딩 템플릿**: CSS 컨테이너 쿼리와 중첩을 써서 Chrome 120 / Safari 17.2 이상이 필요하다. Figma 디자인을 그대로 따르므로 위 시각 규칙(섀도우, 도트)을 적용하지 않았다.

# Personal Hermes 작업실 사이트

캡처 기준으로 재구성한 **Personal Hermes 작업실** 정적 웹앱입니다. 왼쪽 사이드바, 전체 진행상황 대시보드, 프로젝트 관계망, 프로젝트 카드, 시나리오 작성실을 포함합니다.

## 포함 화면

- `전체 진행상황`
  - Obsidian식 프로젝트 관계망
  - 활성 프로젝트 / 평균 진행률 / 주의 항목 지표
  - 프로젝트별 단계, 진행률, 현재 초점 카드
- `시나리오 작성실`
  - 오늘 글쓰기 진입 CTA
  - 전체 흐름 진행률
  - 이전 작성 요약 / 다음 질문
  - 오늘 한 줄 입력 및 `localStorage` 저장
  - 문장→형상→질문 디자인 문법 표시

## 실행 방법

별도 빌드가 필요 없는 정적 사이트입니다.

```bash
python3 -m http.server 8787
```

브라우저에서 아래 주소를 엽니다.

```text
http://localhost:8787
```

## GitHub Pages 배포

저장소에 push한 뒤 GitHub Pages를 켜면 그대로 배포할 수 있습니다.

1. GitHub 저장소 `Settings → Pages` 이동
2. Source를 `Deploy from a branch`로 선택
3. Branch `main` / folder `/root` 선택
4. 저장 후 표시되는 Pages URL 확인

## 파일 구조

```text
.
├── index.html
├── styles.css
├── app.js
├── README.md
└── .github/workflows/pages.yml
```

## 설계 메모

- 프레임워크 없이 HTML/CSS/JS로 작성해서 GitHub Pages 호환성을 우선했습니다.
- 시나리오 작성은 사용자가 먼저 쓰고, AI 검토는 그 다음이라는 흐름을 UI 문구에 반영했습니다.
- 문장/이미지/형상 사고를 위한 `수렴 삼각형`, `깊이/기억 원뿔`, `흐름 레일`, `충돌/컷`, `반복 이미지` 토큰을 별도 섹션으로 두었습니다.

# SAFE GUARD

실시간 영상에서 흉기와 폭력 행동을 탐지하고, 탐지된 영상을 웹에서 확인하는 AI 보안 감시 시스템

3인 팀 프로젝트 · 2024.01 ~ 2024.04 · 학술동아리 yANUs

> **내 담당: 웹 시스템 전체** (Express API 서버, DB 모델, 카카오 로그인, React 화면)
>
> 이 저장소에는 제가 만든 웹 서버와 화면만 있습니다. AI 모델 코드는 포함하지 않습니다.

![메인 화면](docs/images/main.jpg)

## 수상

**2024 한국정보기술학회 하계종합학술대회 대학생 논문경진대회 우수논문상 동상** (2024.05.24)
논문 「인공지능을 활용한 유해 객체 탐지 시스템」 · 김유진, 윤성건, 안상우, 정기현

## 왜 만들었나

방범용 CCTV는 늘고 있지만, 시중 지능형 CCTV는 침입이나 배회 같은 행동을 감지하는 데 초점이 있어 손에 든 물건이 흉기인지, 폭력 상황인지까지 판단하기 어려웠습니다. 흉기 탐지와 행동 인식을 함께 쓰고, 그 결과를 웹에서 바로 확인하는 시스템을 목표로 했습니다.

## 전체 흐름

```mermaid
flowchart LR
  A[카메라 영상] --> B[AI 탐지<br/>YOLOv5 흉기 · SlowFast 행동]
  B -->|탐지 영상 mp4 업로드| C[Express 서버]
  C --> D[(MySQL)]
  C --> E[uploads 폴더]
  F[React 화면] <-->|REST API| C
  F <-->|카카오 로그인| C
```

이 저장소의 범위는 AI가 보낸 영상을 받는 **Express 서버부터 React 화면까지**입니다.

## 구현한 기능

| 기능 | 내용 |
|---|---|
| 탐지 영상 수신 | AI가 보낸 mp4를 `multer`로 받아 업로드 시각을 붙여 저장 |
| 탐지 영상 조회 | 마이페이지에서 최신순으로 재생 |
| 카카오 로그인 | `passport-kakao` OAuth, 첫 로그인 때 회원 자동 생성, 서버 세션 방식 |
| 공지사항 · FAQ | 목록, 상세, 작성, 수정, 삭제. 삭제는 `paranoid` 옵션으로 기록을 남기는 방식 |
| 화면 제공 | 빌드한 React 앱을 Express가 직접 내려줘 서버 하나로 실행 |

| 서비스 소개 | 공지사항 |
|---|---|
| ![서비스 소개](docs/images/service.jpg) | ![공지사항](docs/images/notice.jpg) |

## API

| 메서드 | 경로 | 설명 |
|---|---|---|
| POST | `/api/upload/violenceVideo` | 탐지 영상 업로드 (`videoFile`) |
| GET | `/api/upload/videos` | 탐지 영상 목록, 최신순 |
| GET | `/auth/kakao` | 카카오 로그인 |
| GET | `/auth/logout` | 로그아웃 |
| GET | `/api/user/info` | 로그인한 사용자 정보 |
| GET · POST | `/api/notices`, `/api/faqs` | 목록 조회 · 작성 |
| GET · PUT · DELETE | `/api/notices/:id`, `/api/faqs/:id` | 상세 · 수정 · 삭제 |

## 기술 스택

- **서버:** Node.js, Express, Sequelize, MySQL, Passport, Multer
- **화면:** React 18, React Router, Redux, Lottie
- **AI (팀원 담당):** YOLOv5x, SlowFast, PyTorch, OpenCV

## 역할

| 이름 | 담당 |
|---|---|
| **안상우** | **웹 시스템 개발** |
| 김유진 | 흉기 탐지 AI |
| 윤성건 | 행동 인식 AI |

## 실행 방법

MySQL에 `safeguard` 데이터베이스를 먼저 만듭니다.

```bash
# 화면 빌드
cd client
npm install
npm run build

# 서버 실행
cd ../server
npm install
cp .env.example .env    # DB 정보와 카카오 REST API 키 입력
npm start               # http://localhost:8080
```

카카오 개발자 콘솔에 Redirect URI로 `http://localhost:8080/auth/kakao/callback`을 등록해야 로그인이 됩니다.

## 돌아보며 고친 것

2026년에 저장소를 정리하면서 다음을 고쳤습니다.

- `.gitignore` 파일명 오타로 `.env`가 커밋되던 문제를 고치고, 비밀번호를 환경변수로 분리
- 화면 코드에 직접 적혀 있던 서버 IP를 상대 경로로 변경
- 로그아웃 버튼이 화면 상태만 지우고 서버 세션은 남기던 문제 수정
- 영상 목록이 최신순으로 정렬되지 않던 문제 수정

## 남은 과제

- 공지사항과 FAQ의 작성·수정·삭제 API에 관리자 권한 검사가 없음
- 영상 업로드 API에 인증과 파일 형식 검사가 없음
- 탐지 영상이 사용자별로 구분되지 않음
- 로그인 결과를 URL로 받아 화면에 표시해서, 새로고침하면 화면에서 로그인 상태가 풀려 보임

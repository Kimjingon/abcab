# STARLINE · 1장 나의 운전연수 아저씨

방향을 바꾸며 별을 타고 적의 사격과 녹화된 자신의 경로를 피하는 2D 횡스크롤 액션 게임입니다. 1장 1~3챕터가 들어 있습니다.

## 실행

**[자동 선택](https://kimjingon.github.io/abcab/)** · [PC 고정](https://kimjingon.github.io/abcab/pc/) · [모바일 고정](https://kimjingon.github.io/abcab/mobile/) · [단독 HTML 내려받기](https://github.com/Kimjingon/abcab/raw/refs/heads/master/offline/Starline-Retake.html)

웹에서는 첫 장면을 먼저 받고 이후 필요한 자료를 장면별로 불러옵니다. 내려받은 단독 HTML은 PC 브라우저에서 여세요. GitHub 코드 화면과 일부 모바일 파일 미리보기에서는 게임 스크립트가 실행되지 않습니다. 별도 서버가 필요 없고, 자동 재생이 막히면 탭 또는 Enter로 시작합니다.

세 웹 주소는 같은 브라우저와 프로필에서 저장한 진행도와 스킬을 공유합니다. 자동 선택은 터치 지원 여부를 기준으로 합니다. 터치 노트북에서 키보드로 플레이할 때는 PC 고정 주소를 이용하세요.

- **모바일**은 왼쪽 스틱을 살짝 밀면 걷고 끝까지 밀면 달립니다. 금색 화살표 두 개가 달리기 표시입니다. 스틱을 조금 당기면 다시 걷고, 손을 떼면 멈춥니다. 위로 밀면 위쪽을 조준합니다. 점프는 패드 왼쪽을 누르세요. 위층에서 발밑에 발판이 있을 때 아래로 밀고 점프하면 아래층으로 내려갑니다.
- 오른쪽 마름모 패드는 왼쪽 점프, 위 대시, 아래 Z 포획, 오른쪽 X 잽입니다. Z 탭으로 적 잡기를 유지하고 X로 공격하거나 Z를 다시 탭해 놓습니다. 1챕터 포커스전에서도 Z를 한 번 탭하면 별에 매달립니다. X로 별궤도 킥을 쓰거나 Z를 다시 탭해 줄을 놓습니다. 위아래와 대각선을 포함해 스틱으로 가리킨 방향에서 가장 가까운 유효 표적을 고릅니다. 조명 다리와 보스의 필수 회피에서는 안전한 별을 우선합니다.
- **PC**는 기존 가로 버튼과 키보드 조작을 사용합니다. Z를 누르는 동안 적을 잡고, 놓으면 반동 킥으로 이어집니다.
- PC에서는 좌우 방향키 또는 A·D로 이동합니다. 같은 방향을 두 번 누르고 유지하면 달립니다.
- Space로 점프하고 Shift로 대시합니다. Z로 적을 잡고 X로 공격합니다. 별빛 연타를 구매했다면 X를 여러 번 누르세요.
- 3챕터 조명 다리에서는 Z를 두 번 눌러 별을 갈아탑니다. 일반 전투에서 ← 또는 →와 Z를 같이 누르면 해당 방향에 있는 별과 적 중 가까운 쪽을 잡습니다. 방향을 놓고 Z를 누르면 잡을 수 있는 별이 우선입니다.
- **3챕터 모바일 일반 구간**에서 별에 도착하면 매달립니다. X로 직선 별 킥을 쓰거나 Z를 다시 탭해 놓습니다. 첫 다리 별에서는 Z를 다시 탭하면 다음 별로 넘어갑니다. 점프나 남은 대시로 이탈할 수 있습니다. 몬스터가 살아 있으면 X 연타가 끝나도 잡기를 유지합니다. 적의 공격에 맞으면 잡기가 풀립니다.
- 별을 타는 중이나 매달려 있을 때 X를 누르면 직선 별 킥이 나갑니다. 일반 별은 모바일에서 놓은 뒤, PC에서 도착한 뒤 0.42초 동안도 X를 받습니다. 조명 다리의 첫 별에서 X를 누르면 두 번째 별을 거쳐 공격합니다. 보호막은 뚫을 수 없습니다.
- 리테이크가 길을 녹화하면 다른 높이의 별로 이동합니다. 마지막 릴에서는 회피한 자리도 복사합니다. 회피 중 별에서 X를 미리 누르면 코어가 열릴 때 발차기가 나갑니다. 마지막 릴은 두 번째 회피까지 성공해야 합니다.
- Q로 지도, K로 스킬 상점, Esc로 홈 확인창을 엽니다. 저장은 로컬 브라우저에 남으며 파일 경로가 바뀌면 이전 진행을 읽지 못할 수 있습니다.

## 소스와 재빌드

Node.js 22 이상에서 저장소 최상위 폴더를 기준으로 실행합니다. 원본 그림과 오디오는 offline/Starline-Retake.html에 보관하며 `unpack.cjs`가 원본 해시를 확인해 복원합니다. 이미 있는 로컬 리소스는 보존합니다.

```sh
node unpack.cjs
cd src
node build.cjs
node skills/starline-audio/scripts/check.cjs
node skills/starline-replay/scripts/check.cjs
node growth-test.cjs
node verify2.cjs
```

단독 실행본은 `src/Starline-Velocity.html`입니다. 소스를 수정한 경우 검수한 실행본을 `offline/Starline-Retake.html`에 복사합니다. 원본 리소스를 변경하면 `src/assets.json`의 대상 파일과 SHA-256도 갱신합니다.

## 웹 버전과 배포

저장소 루트에서 아래 명령을 실행합니다. 웹 빌드에는 sharp 0.35.6, 브라우저 검수에는 Playwright와 격리된 Chromium을 사용했습니다.

```sh
node unpack.cjs
node web/build.cjs
node web/test.cjs
```

빌드 시 원화의 크기와 알파 채널을 검사하고 WebP로 변환합니다. 음원은 원본 바이트를 사용합니다. 파일 이름의 해시는 내용이 바뀐 파일에만 새 주소를 부여합니다. 배포본은 루트의 `index.html`, `pc/index.html`, `mobile/index.html`, `media/`, `.nojekyll`입니다. 세 HTML이 같은 게임 스크립트와 미디어를 사용합니다. 소스 변경 후 빌드한 결과를 함께 master에 올리면 GitHub Pages가 루트에서 자동 게시합니다. Pages 자체는 게임 빌드를 실행하지 않습니다. 테스트는 가상 로컬 주소의 요청을 가로채 로컬 파일로 응답합니다. 브라우저 출력은 저장소 밖 `../web-qa/`에 둡니다.

브라우저 검수는 로컬 Playwright와 Chromium을 준비하고 빌드 결과를 `src/solo/Starline-Velocity.html`에 복사한 뒤 src에서 `node retake-browser.cjs`와 `node intro-lock.cjs`를 실행합니다. `BROWSER_BIN`으로 Chromium 위치를 지정할 수 있습니다. 3챕터 영상 재현은 FFmpeg와 Python NumPy가 있는 환경에서 `node record3.cjs`, `python3 mix3.py` 순서입니다.

게임 효과 리소스의 라이선스는 [fx/LICENSE](src/fx/LICENSE)에 있습니다.

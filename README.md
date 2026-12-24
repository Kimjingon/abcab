# STARLINE · 1장 나의 운전연수 아저씨

방향을 바꾸며 별을 타고 적의 사격과 녹화된 자신의 경로를 피하는 2D 횡스크롤 액션 게임입니다. 1장 1~3챕터가 들어 있습니다.

## 실행

[단독 HTML 내려받기](https://github.com/Kimjingon/abcab/raw/refs/heads/master/index.html) 후 Chrome이나 Safari에서 파일을 여세요. GitHub 코드 화면과 일부 모바일 파일 미리보기에서는 게임 스크립트가 실행되지 않습니다. 별도 서버가 필요 없고, 자동 재생이 막히면 탭 또는 Enter로 시작합니다.

- 좌우 방향키 또는 A·D로 이동합니다. 같은 방향을 두 번 누르고 유지하면 달립니다.
- Space로 점프하고 Shift로 대시합니다. Z로 적을 잡고 X로 공격합니다. 별빛 연타를 구매했다면 X를 여러 번 누르세요.
- 3챕터 조명 다리에서는 Z를 두 번 눌러 별을 갈아탑니다. 복층 통로에서 별과 적이 겹치면 오른쪽을 누르면서 Z로 별을 타고 방향을 놓고 Z로 적을 잡습니다.
- 리테이크가 길을 녹화하면 다른 높이의 별로 이동합니다. 마지막 릴에서는 회피한 자리도 복사합니다. 코어가 열릴 때 별에서 X를 누르고 착지 후 X를 이어 누르세요.
- Q로 지도, K로 스킬 상점, Esc로 홈 확인창을 엽니다. 저장은 로컬 브라우저에 남으며 파일 경로가 바뀌면 이전 진행을 읽지 못할 수 있습니다.

## 소스와 재빌드

Node.js 22 이상에서 저장소 최상위 폴더를 기준으로 실행합니다. 게임 그림과 오디오는 HTML 안에 한 번만 보관하며 `unpack.cjs`가 원본 해시를 확인해 복원합니다. 이미 있는 로컬 리소스는 보존합니다.

```sh
node unpack.cjs
cd src
node build.cjs
node skills/starline-audio/scripts/check.cjs
node skills/starline-replay/scripts/check.cjs
node growth-test.cjs
node verify2.cjs
```

빌드 결과는 `src/Starline-Velocity.html`입니다. 첫 빌드는 `index.html`과 바이트 단위로 일치합니다. 로직 변경 후 재배포할 때는 새 HTML을 최상위에 복사합니다. 리소스를 변경할 경우 `src/assets.json`의 대상 파일과 SHA-256도 함께 갱신합니다.

브라우저 검수는 로컬 Playwright와 Chromium을 준비하고 빌드 결과를 `src/solo/Starline-Velocity.html`에 복사한 뒤 src에서 `node retake-browser.cjs`와 `node intro-lock.cjs`를 실행합니다. `BROWSER_BIN`으로 Chromium 위치를 지정할 수 있습니다. 3챕터 영상 재현은 FFmpeg와 Python NumPy가 있는 환경에서 `node record3.cjs`, `python3 mix3.py` 순서입니다.

게임 효과 리소스의 라이선스는 [fx/LICENSE](src/fx/LICENSE)에 있습니다.

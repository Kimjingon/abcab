<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; connect-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>STARLINE · 1장 01–03 · 리허설이 끝나지 않아</title>
<!-- PixelFX 0.3.1 · patch-gg/pixelfx
/*LICENSE*/
-->
<style>
[hidden]{display:none!important}*{box-sizing:border-box;user-select:none;-webkit-user-select:none;touch-action:none}body{background:#080a20;margin:0;display:grid;place-items:center;height:100vh;height:100dvh;overflow:hidden}main{visibility:hidden;width:min(100vw,177.77778vh);width:min(100vw,177.77778dvh);position:relative;aspect-ratio:16/9}canvas{display:block;width:100%;height:100%}button{padding:0;position:absolute;border:0;background:transparent;cursor:pointer;bottom:0;height:16%}button:focus-visible{outline:3px solid white;outline-offset:-3px}#pause{top:2%;right:6%;width:5.4%;height:9%}#pause{right:1%}#restart{inset:0;width:100%;height:100%}
#boot{position:fixed;inset:0;display:grid;place-content:center;text-align:center;padding:24px;background:radial-gradient(ellipse at 50% 100%,#333b85,transparent 72%),#0a102e;color:#fff9ee;font:600 16px/1.65 system-ui;word-break:keep-all}
#boot b{font:italic 900 clamp(32px,9vw,64px) Arial,sans-serif;color:#ffe49c;letter-spacing:-.05em}
#statusText{margin:16px auto;max-width:32em;white-space:pre-line}
#rotate{display:none}
@media(orientation:portrait){#rotate{display:block;position:absolute;top:calc(50% + 31vw);width:100%;text-align:center;font:14px system-ui;color:#cbd3f6;pointer-events:none}}
main{container-type:inline-size}
#exitBox{box-sizing:border-box;width:min(88vw,470px);background:linear-gradient(135deg,#1f2652,#0d122e);color:#f3f5ff;border:1px solid #878fd1;border-radius:23px;padding:clamp(18px,4vh,32px);font:500 15px/1.6 system-ui;box-shadow:0 12px 75px #03061fa8;word-break:keep-all}
#exitBox::backdrop{background:#020621ac}#exitBox b{font:900 italic 14px Arial;color:#ffe590;letter-spacing:2px}
#exitBox h2{margin:.32em 0 .4em;font-size:clamp(19px,4.7vh,28px)}
#exitBox p{color:#c8d1f4;min-height:2.8em;margin:0 0 1.3em}
#exitBox div{display:flex;gap:12px}#exitBox button{position:static;flex:1;height:48px;color:#ebeeff;border-radius:12px;background:#333f6f;font:750 16px system-ui}
#exitBox #leave{background:#ffe392;color:#161936}#exitBox button:focus-visible{outline-offset:3px;outline:2px solid #a6f5ff}
#startGate{inset:0;width:100%;height:100%;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:1.2cqw;padding:0 0 6%;background:linear-gradient(180deg,#0b102400 23%,#0a0d2866 55%,#0a0d28f5 100%);color:#fff;font:700 1.55cqw system-ui}
#startGate strong{display:flex;align-items:center;gap:1.3cqw;font-size:2.28cqw;border:1px solid #ffefb8;padding:1.25cqw 3.2cqw;border-radius:5cqw;background:linear-gradient(115deg,#fff3b7,#ffd584);color:#171735;box-shadow:0 0 4cqw #fbb87b50}
#startGate strong:before{content:'▶';font-size:1.6cqw}
#startGate span{color:#faf9ff;text-shadow:0 2px 6px #151130}
</style></head>
<body><aside id="boot" role="status"><b>✦ STARLINE</b><div id="statusText">파일 미리보기에서는 게임을 실행할 수 없어요.&#10;아이폰에서는 파일을 길게 눌러 공유한 뒤&#10;Local HTML Viewer 같은 앱으로 열어 주세요.&#10;&#10;맥에서는 Safari나 Chrome으로 열 수 있어요.</div></aside>
<script>
function bootError(){document.getElementById('statusText').textContent='게임을 불러오지 못했어요. 파일을 다시 열어 주세요. 계속 멈추면 다른 브라우저로 열어 주세요.'}
window.addEventListener('error',function(){if(!document.getElementById('boot').hidden)bootError()});
document.getElementById('statusText').textContent='게임을 준비하고 있어요…'
</script><main><canvas width="1280" height="720" aria-label="원이가 야간 연수장에서 주차장을 넘어 방송국 옥상과 지하 연습실, 최종 편집실로 가는 액션 게임"></canvas>
<button id="left" style="left:0%;width:10%" aria-label="왼쪽"></button><button id="right" style="left:10%;width:10%" aria-label="오른쪽"></button>
<button id="dash" style="left:20%;width:14%" aria-label="대시"></button>
<button id="jump" style="left:55%;width:15%" aria-label="점프"></button><button id="hook" style="left:70%;width:15%" aria-label="적 포착 또는 별 연결"></button><button id="hit" style="left:85%;width:15%" aria-label="공격"></button>
<button id="shop" hidden aria-label="스킬 상점 열기" style="left:15.8%;width:14.2%;top:7%;height:7%"></button>
<button id="map"  style="left:73%;width:14%;top:1%;height:10%" aria-label="경로 지도 열기 또는 닫기"></button>
<button id="again" hidden style="left:36%;width:28%;top:74%;height:10%" aria-label="처음부터"></button>
<button id="pause" aria-label="일시정지 및 홈 복귀"></button><button id="restart" aria-label="시작 또는 재개" hidden></button><div id="rotate">가로로 돌리면 화면이 더 커져요.</div>
<button id="startGate" hidden><strong>화면을 탭하거나 Enter를 눌러 시작하세요</strong><span>소리와 함께 오프닝이 시작됩니다</span></button>
<dialog id="exitBox"  aria-labelledby="exitTitle" aria-describedby="exitInfo"><b>STARLINE</b><h2 id="exitTitle">홈으로 돌아갈까요?</h2><p id="exitInfo"></p><div><button id="stay" autofocus>계속하기</button><button id="leave">홈으로</button></div></dialog></main><script>
/*CODE*/
</script></body></html>

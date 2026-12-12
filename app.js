(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const initial = 15 * 3600 + 42 * 60 + 18;
  const end = 18 * 3600;
  const daily = 18800 / 23;
  let seconds = initial, checkedOut = false, privateMoney = false;
  let lastTick = performance.now();
  const money = value => value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function render() {
    const effective = Math.max(0, Math.min(seconds, end) - 9 * 3600 - Math.min(3600, Math.max(0, seconds - 12 * 3600)));
    const fraction = Math.min(1, effective / (8 * 3600));
    const left = Math.max(0, end - Math.floor(seconds));
    const done = left === 0;
    $('demo-countdown').textContent = done ? '今天，收工了' : [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map(v => String(v).padStart(2, '0')).join(':');
    $('demo-countdown').style.fontSize = done ? 'clamp(28px,3vw,38px)' : '';
    $('demo-phase').textContent = done ? '已下班' : '工作中';
    $('demo-label').textContent = done ? '留一点时间，给自己。' : '距离下班还有';
    $('demo-today').textContent = privateMoney ? '••••' : money(daily * fraction);
    $('demo-month').textContent = privateMoney ? '••••' : money(daily * (3 + fraction));
    $('demo-progress').firstElementChild.style.width = `${fraction * 100}%`;
    $('demo-progress').setAttribute('aria-valuenow', String(Math.round(fraction * 100)));
    $('demo-punch').disabled = checkedOut;
    $('demo-punch').textContent = checkedOut ? '演示已打卡' : '演示下班打卡';
  }
  setInterval(() => {
    const now = performance.now(), elapsed = (now - lastTick) / 1000; lastTick = now;
    seconds = Math.min(end, seconds + elapsed);
    render();
  }, 1000);
  $('demo-jump').addEventListener('click', () => { seconds = end; render(); $('demo-status').textContent = '到点啦。应用会按设置播放闭馆铃，网页演示默认静音。'; });
  $('demo-punch').addEventListener('click', () => { checkedOut = true; render(); $('demo-status').textContent = '演示打卡成功，工时已结束。当前按排班预估，倒计时和工资仍跟随排班；应用中可切换按打卡预估。'; });
  $('demo-reset').addEventListener('click', () => { seconds = initial; checkedOut = false; lastTick = performance.now(); render(); $('demo-status').textContent = '示例月薪 ¥18,800，按 23 个工作日折算。不会读取你的工资。'; });
  $('demo-privacy').addEventListener('click', () => { privateMoney = !privateMoney; $('demo-privacy').setAttribute('aria-pressed', String(privateMoney)); $('demo-privacy').textContent = privateMoney ? '显示金额' : '隐藏金额'; render(); });
  const audio = $('closing-bell'), listen = $('listen-bell'); audio.volume = .35;
  listen.addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); audio.currentTime = 0; listen.textContent = '试听闭馆铃'; return; }
    try { await audio.play(); listen.textContent = '停止试听'; $('audio-status').textContent = '原创柔和短铃 · 约 7 秒，可在应用中调节音量。'; }
    catch { $('audio-status').textContent = '浏览器暂时无法播放，可以下载应用后试听。'; }
  });
  audio.addEventListener('ended', () => { listen.textContent = '试听闭馆铃'; });
  render();
})();

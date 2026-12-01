/* Bài Thiền là gì: chọn phương pháp + đồng hồ ngồi thiền có chuông và lời nhắc */
(function () {
  var M = {
    m1: { n: 'Theo dõi hơi thở', t: 5, count: true, g: ['Thở ra một hơi dài qua miệng. Rồi để hơi thở tự nhiên qua mũi.', 'Chọn một chỗ để cảm hơi thở: đầu mũi, hoặc bụng.', 'Đếm thầm ở cuối mỗi hơi thở ra, từ một đến mười.', 'Lạc mất số? Mỉm cười. Quay về số một.', 'Không điều khiển hơi thở. Để nó như nó là.', 'Dài thì biết dài. Ngắn thì biết ngắn.', 'Mỗi lần quay về là một lần tập.'] },
    m2: { n: 'Quét cơ thể', t: 10, scan: ['Cảm sức nặng cơ thể giao cho sàn.', 'Các ngón chân, bàn chân trái.', 'Cổ chân, bắp chân, đầu gối trái.', 'Đùi trái, hông trái.', 'Các ngón chân, bàn chân phải.', 'Cổ chân, bắp chân, đầu gối phải.', 'Đùi phải, hông phải.', 'Bụng mềm. Lưng dưới.', 'Ngực, lưng trên, hai bả vai.', 'Hai cánh tay, hai bàn tay.', 'Cổ, hàm, lưỡi, hai má.', 'Mắt, trán, đỉnh đầu.', 'Cả cơ thể như một khối, đang thở.'] },
    m3: { n: 'Chánh niệm, ghi nhận', t: 10, g: ['Theo dõi hơi thở vài phút cho tâm lắng lại.', 'Mở rộng sự chú ý. Điều gì đang rõ nhất?', 'Gọi tên thật khẽ: nghe, nghĩ, nhớ, lo, ngứa, đau…', 'Gọi tên một lần, rồi để nó trôi qua.', 'Thấy nó thay đổi. Mọi thứ đến rồi đi.', 'Không có gì nổi bật thì quay về hơi thở.', 'Mình là bầu trời, không phải đám mây.'] },
    m4: { n: 'Thiền từ bi', t: 8, g: ['Đặt một tay lên ngực. Thở vài hơi êm.', 'Mong mình được bình an. Mong mình được khỏe mạnh.', 'Mong mình được hạnh phúc. Mong mình sống nhẹ nhàng.', 'Nghĩ đến một người thương. Gửi cùng bốn câu.', 'Một người mình gặp mà không quen. Mong người ấy bình an.', 'Một người mình đang khó chịu, “khó vừa vừa” thôi.', 'Mong tất cả mọi người, mọi loài được bình an.'] },
    m5: { n: 'Thiền mantra', t: 5, so: true, g: ['Chọn một câu niệm. Đọc thành tiếng vài lần.', 'So khi hít vào. Hum khi thở ra.', 'Hạ xuống thì thầm.', 'Chỉ còn môi mấp máy. Rồi chỉ trong tâm.', 'Lạc khỏi câu niệm? Nhận ra, quay về.', 'Thả câu niệm ra. Ngồi trong khoảng lặng.'] },
    m6: { n: 'Thiền đi bộ', t: 5, walk: true, g: ['Đứng yên. Cảm sức nặng dồn xuống hai bàn chân.', 'Đi chậm hơn bình thường nhiều.', 'Nhấc… đưa… đặt. Biết rõ từng phần.', 'Đến cuối lối thì dừng, thở, quay người chậm.', 'Tâm lạc thì đứng lại, cảm bàn chân, rồi đi tiếp.', 'Đi như thể đang hôn mặt đất bằng bàn chân.'] },
    m7: { n: 'Nhìn ngọn nến', t: 5, candle: true },
    m8: { n: 'Lắng nghe', t: 5, g: ['Nghe trọn tiếng chuông đến khi nó tắt hẳn.', 'Mở đôi tai ra mọi hướng. Âm thanh gần nhất là gì?', 'Âm thanh xa nhất là gì?', 'Nghe như nghe nhạc: cao, thấp, to, nhỏ.', 'Đang thích hay đang ghét một tiếng nào đó? Biết vậy.', 'Để ý khoảng lặng giữa các âm thanh.'] }
  };
  var $ = function (i) { return document.getElementById(i); };
  var timer = $('thTimer'); if (!timer) return;
  var cur = 'm1', mins = 5, running = false, paused = false, t0 = 0, acc = 0, raf = 0, lastG = -1, lastMid = 0, lastCount = -1, wake = null, ac = null;
  var IN = 4, OUT = 6, CYC = IN + OUT;

  function bell(n, gap) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      for (var k = 0; k < (n || 1); k++) {
        var st = ac.currentTime + 0.05 + k * (gap || 2.6);
        [[1, .35, 7], [2.71, .16, 4.5], [5.15, .08, 2.6], [8.2, .03, 1.4]].forEach(function (p) {
          var o = ac.createOscillator(), g = ac.createGain();
          o.type = 'sine'; o.frequency.value = 216 * p[0];
          g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(p[1], st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + p[2]);
          o.connect(g); g.connect(ac.destination); o.start(st); o.stop(st + p[2] + 0.1);
        });
      }
    } catch (e) {}
  }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function setGuide(txt) { var g = $('thGuide'); if (g.textContent === txt) return; g.style.opacity = 0; setTimeout(function () { g.textContent = txt; g.style.opacity = 1; }, 300); }

  function select(m, setMins) {
    cur = m; var d = M[m];
    [].forEach.call($('thMethods').children, function (b) { b.classList.toggle('on', b.dataset.m === m); });
    $('thName').textContent = d.n;
    if (setMins) { mins = d.t; [].forEach.call($('thMins').children, function (b) { b.classList.toggle('on', +b.dataset.t === mins); }); }
    if (!running) reset();
  }
  function reset() {
    running = false; paused = false; acc = 0; lastG = -1; lastCount = -1; cancelAnimationFrame(raf);
    $('thStart').textContent = '▶ Bắt đầu'; $('thBig').textContent = fmt(mins * 60); $('thPhase').textContent = 'Sẵn sàng';
    $('thProg').style.width = '0'; $('thRing').style.transform = 'scale(.62)';
    var o = $('thOrb'); o.classList.toggle('flame', cur === 'm7'); o.classList.remove('dark');
    setGuide(cur === 'm7' ? 'Đặt nến cách mặt một sải tay, đầu ngọn lửa ngang tầm mắt. Hoặc nhìn ngọn lửa nhỏ trên màn hình.' : cur === 'm6' ? 'Đứng ở đầu lối đi. Bấm bắt đầu rồi cất máy vào túi, nghe chuông.' : 'Ngồi thẳng, vai thả. Khi sẵn sàng thì bấm bắt đầu.');
    if (wake) { try { wake.release(); } catch (e) {} wake = null; }
  }
  function frame() {
    var el = acc + (running && !paused ? (performance.now() - t0) / 1000 : 0), total = mins * 60, left = total - el, d = M[cur];
    $('thBig').textContent = fmt(left); $('thProg').style.width = Math.min(100, el / total * 100) + '%';
    var c = el % CYC, phase, sc;
    if (c < IN) { phase = 'Hít vào'; sc = .62 + .38 * Math.sin(c / IN * Math.PI / 2); } else { phase = 'Thở ra'; sc = 1 - .38 * Math.sin((c - IN) / OUT * Math.PI / 2); }
    if (!$('thOrbOn').checked) $('thOrb').classList.add('no-ring'); else $('thOrb').classList.remove('no-ring');
    $('thRing').style.transform = 'scale(' + sc.toFixed(3) + ')';
    var cyc = Math.floor(el / CYC);
    if (d.count) { var n = cyc % 10 + 1; phase = (c < IN ? 'Hít vào · ' : 'Thở ra · ') + n; }
    if (d.so) phase = c < IN ? 'So…' : 'Hum…';
    if (d.walk) { var w = Math.floor(el / 1.6) % 3; phase = ['Nhấc…', 'Đưa…', 'Đặt…'][w]; }
    var gi;
    if (d.candle) {
      var r = el % 90, look = r < 60; $('thOrb').classList.toggle('dark', !look); $('thOrb').classList.toggle('flame', look);
      phase = look ? 'Mở mắt, nhìn' : 'Nhắm mắt';
      gi = look ? 'Nhìn vào đầu bấc, chỗ ngọn lửa đứng yên nhất. Ít chớp mắt, nhưng không gồng.' : 'Nhắm mắt. Nhìn hình ngọn lửa còn đọng giữa hai lông mày đến khi nó tan.';
      if (left < 30) gi = 'Xoa ấm hai lòng bàn tay, áp lên mắt. Ngồi yên trong bóng tối của bàn tay.';
      setGuide(gi);
    } else if (d.scan) {
      var k = Math.min(d.scan.length - 1, Math.floor(el / total * d.scan.length));
      if (k !== lastG) { lastG = k; setGuide(d.scan[k]); }
    } else {
      var per = Math.max(25, total / d.g.length), k2 = Math.min(d.g.length - 1, Math.floor(el / per));
      if (left < 20) { if (lastG !== 99) { lastG = 99; setGuide('Ba hơi thở sâu. Xoa hai lòng bàn tay, áp lên mắt, rồi mới mở mắt.'); } }
      else if (k2 !== lastG) { lastG = k2; setGuide(d.g[k2]); }
    }
    $('thPhase').textContent = running ? (paused ? 'Tạm dừng' : phase) : 'Sẵn sàng';
    if (running && !paused) {
      if ($('thMid').checked) { var mk = Math.floor(el / 300); if (mk > lastMid && left > 20) { lastMid = mk; bell(1); } }
      if (left <= 0) { if ($('thBell').checked) bell(3, 2.4); finish(); return; }
      raf = requestAnimationFrame(frame);
    }
  }
  function finish() {
    acc = mins * 60; running = false; cancelAnimationFrame(raf);
    $('thBig').textContent = '0:00'; $('thPhase').textContent = 'Xong'; $('thProg').style.width = '100%'; $('thStart').textContent = '↻ Ngồi lại';
    $('thOrb').classList.remove('dark'); setGuide('Cảm ơn mình đã ngồi. Mang một chút tĩnh lặng này theo vào việc tiếp theo.');
    if (wake) { try { wake.release(); } catch (e) {} wake = null; }
    acc = 0;
  }
  $('thStart').addEventListener('click', function () {
    if (!running) {
      running = true; paused = false; acc = 0; lastG = -1; lastMid = 0; t0 = performance.now();
      if ($('thBell').checked) bell(3, 2.4); else bell(0);
      if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; }).catch(function () {});
      this.textContent = '❚❚ Tạm dừng'; raf = requestAnimationFrame(frame);
    } else if (!paused) {
      paused = true; acc += (performance.now() - t0) / 1000; cancelAnimationFrame(raf); this.textContent = '▶ Tiếp tục'; frame();
    } else {
      paused = false; t0 = performance.now(); this.textContent = '❚❚ Tạm dừng'; raf = requestAnimationFrame(frame);
    }
  });
  $('thStop').addEventListener('click', reset);
  $('thMethods').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) select(b.dataset.m, true); });
  $('thMins').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; mins = +b.dataset.t;
    [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); if (!running) reset();
  });
  function goTimer(m) { if (running) reset(); select(m, true); timer.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  [].forEach.call(document.querySelectorAll('.th-try'), function (b) { b.addEventListener('click', function () { goTimer(b.dataset.m); }); });
  var ch = $('thChoose');
  if (ch) ch.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(ch.children, function (x) { x.classList.toggle('on', x === b); });
    var card = $(b.dataset.go); if (running) reset(); select(b.dataset.go, true);
    [].forEach.call(document.querySelectorAll('.th-m.hl'), function (x) { x.classList.remove('hl'); });
    if (card) { card.classList.add('hl'); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { card.classList.remove('hl'); }, 4000); }
  });
  select('m1', false); reset();
})();

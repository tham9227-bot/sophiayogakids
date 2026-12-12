// Bài Định tuyến đúng và sai: phóng to hình + bảng tự kiểm tra
(function () {
  var lb = document.querySelector('.dt-lb');
  if (lb) {
    var big = lb.querySelector('img');
    document.querySelectorAll('.dt-zoom').forEach(function (b) {
      b.addEventListener('click', function () {
        var im = b.querySelector('img'); big.src = im.src; big.alt = im.alt; lb.hidden = false;
      });
    });
    lb.addEventListener('click', function () { lb.hidden = true; big.src = ''; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
  }
  var box = document.querySelector('.dt-check');
  if (!box) return;
  var cks = box.querySelectorAll('input'), out = box.querySelector('.dt-check-r');
  function upd() {
    var n = 0; cks.forEach(function (c) { if (c.checked) n++; });
    out.textContent = n === 0 ? 'Chưa đánh dấu điểm nào.' :
      n < 5 ? 'Được ' + n + '/8 điểm. Chọn một điểm chưa đạt, chỉnh nó trước, giữ thêm 3 hơi thở.' :
      n < 8 ? 'Được ' + n + '/8 điểm. Rất gần rồi. Điểm còn lại thường là vai hoặc hơi thở.' :
      'Đủ 8/8 điểm. Tư thế đang vững chãi và dễ chịu. Thở thêm vài hơi, tận hưởng nó.';
  }
  cks.forEach(function (c) { c.addEventListener('change', upd); });
  box.querySelector('.dt-reset').addEventListener('click', function () { cks.forEach(function (c) { c.checked = false; }); upd(); });
})();

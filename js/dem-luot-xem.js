// Đếm lượt xem trang (không cookie, không lưu IP): gửi đường dẫn trang + mã khách ngẫu nhiên lưu trong trình duyệt.
// Máy nào đã mở /thong-ke/ và bấm "Không đếm máy này" thì không gửi.
(function () {
  try {
    if (localStorage.getItem('sy-khong-dem') || location.hostname.indexOf('sophiayogakids.com') < 0) return;
    var v = localStorage.getItem('sy-khach');
    if (!v) { v = (Date.now().toString(36) + Math.random().toString(36).slice(2, 12)).replace(/[^a-z0-9]/g, ''); localStorage.setItem('sy-khach', v); }
    var p = location.pathname.replace(/index\.html$/, '');
    var b = JSON.stringify({ p: p, v: v, r: document.referrer, t: document.title });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/xem', new Blob([b], { type: 'application/json' }));
    else fetch('/api/xem', { method: 'POST', body: b, keepalive: true });
  } catch (e) {}
})();

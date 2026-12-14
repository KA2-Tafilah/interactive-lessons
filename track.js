/* عدّاد زيارات بدون أسماء: بيبعت الصفحة ونوع الجهاز بس */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycby_iQioW9zjI9Vx9KlTgKqRunjJ0JhaPG5vCS72Gj248NyVoiO-IhiGc2QA8srl7mj9zw/exec';
  if (!/github\.io$/.test(location.hostname) || URL.indexOf('https://') !== 0) return;
  var seg = decodeURIComponent(location.pathname).split('/').filter(Boolean);
  var file = (seg[seg.length - 1] || '').replace(/\.html?$/i, '');
  var info = { grade: '', term: '', type: 'الرئيسية', page: 'الصفحة الرئيسية' };
  if (seg.length >= 5) {
    info.grade = seg[seg.length - 4]; info.term = seg[seg.length - 3];
    /* التاسع والعاشر فيهم مجلد للمادة: الصف/المادة/الفصل/دروس */
    if (seg.length >= 6 && /^الصف/.test(seg[seg.length - 5])) info.grade = seg[seg.length - 5] + ' - ' + seg[seg.length - 4];
    var folder = seg[seg.length - 2];
    info.type = folder === 'دروس' ? 'درس' : (/نشاط/.test(file) ? 'نشاط' : 'تجربة');
    info.page = file;
  }
  var id = '';
  try { id = localStorage.getItem('ka2_anon') || ''; if (!id) { id = Math.random().toString(36).slice(2, 10); localStorage.setItem('ka2_anon', id); } } catch (e) {}
  info.id = id;
  info.device = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)) ? 'موبايل' : 'لابتوب';
  function send(ev) {
    var d = JSON.parse(JSON.stringify(info)); d.ev = ev;
    try { fetch(URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }); } catch (e) {}
  }
  send('open');
  if (info.type === 'الرئيسية') return;
  window.KA2_URL = URL; window.KA2_INFO = info;
  var fb = document.createElement('script'); fb.src = '/interactive-lessons/feedback.js'; fb.defer = true; document.head.appendChild(fb);
  var used = false;
  function onUse(e) {
    if (used) return;
    var t = e.target && e.target.closest ? e.target.closest('button,input,select,textarea,[draggable],label,.opt') : null;
    if (!t || t.closest('.parttabs,nav,header,footer,.fb-box,.fb-ov')) return;
    used = true; send('use');
    document.removeEventListener('click', onUse, true); document.removeEventListener('input', onUse, true);
  }
  document.addEventListener('click', onUse, true); document.addEventListener('input', onUse, true);
})();

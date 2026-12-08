/* زر «عندك ملاحظة؟» للمعلمين: بيبعت الملاحظة لجدول شادي + إيميل تنبيه.
   ولا تعديل على الدرس إلا بعد ما شادي يراجع ويوافق. إعداد وتصميم: شادي الجرابعة */
(function () {
  if (window.__ka2fb) return; window.__ka2fb = 1;
  var URL = (window.KA2_URL || '');
  var info = window.KA2_INFO || {};
  if (URL.indexOf('https://') !== 0) return;

  var css = '' +
    '.fb-box{max-width:980px;margin:26px auto 8px;padding:18px 20px;border-radius:16px;background:#fff8e6;border:1.5px dashed #e8a317;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-family:inherit;direction:rtl}' +
    '.fb-box p{margin:0;color:#3d4a66;font-size:15px;line-height:1.7}.fb-box b{color:#0f2742;font-size:17px;display:block}' +
    '.fb-btn{background:#e8a317;color:#0f2742;border:0;border-radius:12px;padding:11px 20px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 4px 14px rgba(232,163,23,.35)}' +
    '.fb-btn:hover{filter:brightness(1.05)}.fb-btn:disabled{opacity:.6;cursor:wait}' +
    '.fb-ov{position:fixed;inset:0;background:rgba(15,39,66,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl}' +
    '.fb-dlg{background:#fff;border-radius:18px;max-width:520px;width:100%;max-height:92vh;overflow:auto;padding:20px 20px 16px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-family:inherit;color:#14213d}' +
    '.fb-dlg h3{margin:0 0 4px;font-size:20px;color:#0f2742}.fb-dlg .fb-sub{margin:0 0 14px;color:#6b7690;font-size:14px;line-height:1.6}' +
    '.fb-dlg label{display:block;font-weight:700;margin:12px 0 5px;font-size:15px}.fb-dlg label i{color:#d64545;font-style:normal}' +
    '.fb-dlg input,.fb-dlg select,.fb-dlg textarea{width:100%;box-sizing:border-box;border:1.5px solid #dfe4ee;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;background:#fff;color:#14213d}' +
    '.fb-dlg textarea{min-height:120px;resize:vertical;line-height:1.7}.fb-dlg input:focus,.fb-dlg select:focus,.fb-dlg textarea:focus{outline:none;border-color:#0e9f8e}' +
    '.fb-ro{background:#f4f6fb;border-radius:10px;padding:9px 12px;font-size:14px;color:#3d4a66;line-height:1.6}' +
    '.fb-types{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fb-types button{border:1.5px solid #dfe4ee;background:#fff;border-radius:10px;padding:9px 6px;font:inherit;font-size:14px;cursor:pointer;color:#14213d}' +
    '.fb-types button.on{border-color:#0e9f8e;background:#e3f6f3;font-weight:800}' +
    '.fb-err{color:#d64545;font-size:14px;margin-top:10px;min-height:1em}.fb-row{display:flex;gap:10px;margin-top:14px}' +
    '.fb-send{flex:1;background:#0e9f8e;color:#fff;border:0;border-radius:12px;padding:12px;font:inherit;font-weight:800;font-size:16px;cursor:pointer}' +
    '.fb-cancel{background:#eef0f4;color:#3d4a66;border:0;border-radius:12px;padding:12px 18px;font:inherit;font-size:16px;cursor:pointer}' +
    '.fb-hp{position:absolute;left:-5000px;width:1px;height:1px;overflow:hidden}' +
    '.fb-ok{text-align:center;padding:16px 6px}.fb-ok .fb-ic{font-size:44px}.fb-ok p{color:#3d4a66;line-height:1.8}' +
    '.fb-cnt{font-size:12px;color:#6b7690;text-align:left;margin-top:3px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var TYPES = ['خطأ في معلومة', 'خطأ في رقم أو حساب', 'سؤال أو جزء ناقص', 'اقتراح تحسين', 'مشكلة بالعرض أو التشغيل', 'غير ذلك'];

  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in (attrs || {})) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function txt(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function currentPart() {
    var b = document.querySelector('.parttabs button.on');
    if (!b) return '';
    var c = b.cloneNode(true); var sm = c.querySelector('small'); if (sm) sm.remove();
    return txt(c.textContent);
  }
  function pageTitle() { var h = document.querySelector('h1'); if (!h) return info.page || document.title; var c = h.cloneNode(true); [].forEach.call(c.querySelectorAll('.en'), function (x) { x.remove(); }); return txt(c.textContent) || info.page; }

  function open() {
    var savedName = ''; try { savedName = localStorage.getItem('ka2_teacher') || ''; } catch (e) {}
    var part = currentPart();
    var ov = el('div', { 'class': 'fb-ov', role: 'dialog', 'aria-modal': 'true' });
    var d = el('div', { 'class': 'fb-dlg' });
    d.innerHTML =
      '<h3>📝 عندك ملاحظة على هالصفحة؟</h3>' +
      '<p class="fb-sub">ملاحظتك بتوصل لمعدّ الدروس، وبيراجعها قبل أي تعديل. شكراً لأنك بتساعدنا نحسّن الشغل.</p>' +
      '<div class="fb-ro"><b>الصفحة:</b> ' + esc(pageTitle()) + (info.grade ? ' · ' + esc(info.grade) : '') + (part ? '<br><b>الجزء:</b> ' + esc(part) : '') + '</div>' +
      '<label for="fb-n">اسم المعلم/ة <i>*</i></label><input id="fb-n" maxlength="60" autocomplete="name" placeholder="الاسم الثلاثي">' +
      '<label>نوع الملاحظة <i>*</i></label><div class="fb-types">' + TYPES.map(function (t) { return '<button type="button">' + t + '</button>'; }).join('') + '</div>' +
      '<label for="fb-t">الملاحظة <i>*</i></label><textarea id="fb-t" maxlength="1500" placeholder="اكتب الملاحظة، ويا ريت تحدد مكانها (مثلاً: السؤال 3 بالمراجعة، أو الرسم الثاني بالجزء 1) والتصحيح المقترح."></textarea><div class="fb-cnt" id="fb-c">0 / 1500</div>' +
      '<div class="fb-hp"><label>اتركه فاضي<input id="fb-w" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="fb-err" id="fb-e"></div>' +
      '<div class="fb-row"><button type="button" class="fb-send">إرسال الملاحظة</button><button type="button" class="fb-cancel">إلغاء</button></div>';
    ov.appendChild(d); document.body.appendChild(ov);
    var n = d.querySelector('#fb-n'), t = d.querySelector('#fb-t'), e = d.querySelector('#fb-e'), cnt = d.querySelector('#fb-c');
    n.value = savedName; (savedName ? t : n).focus();
    var kind = '';
    [].forEach.call(d.querySelectorAll('.fb-types button'), function (b) {
      b.onclick = function () { [].forEach.call(d.querySelectorAll('.fb-types button'), function (x) { x.classList.remove('on'); }); b.classList.add('on'); kind = b.textContent; };
    });
    t.oninput = function () { cnt.textContent = t.value.length + ' / 1500'; };
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    function key(ev) { if (ev.key === 'Escape') close(); }
    document.addEventListener('keydown', key);
    ov.onclick = function (ev) { if (ev.target === ov) close(); };
    d.querySelector('.fb-cancel').onclick = close;
    d.querySelector('.fb-send').onclick = function () {
      var name = txt(n.value), note = String(t.value || '').trim();
      if (name.length < 3) { e.textContent = 'اكتب اسمك لو سمحت (إجباري).'; n.focus(); return; }
      if (!kind) { e.textContent = 'اختار نوع الملاحظة.'; return; }
      if (note.length < 5) { e.textContent = 'اكتب الملاحظة.'; t.focus(); return; }
      var last = 0; try { last = +localStorage.getItem('ka2_fb_last') || 0; } catch (x) {}
      if (Date.now() - last < 20000) { e.textContent = 'استنى ثواني قبل ما تبعت ملاحظة ثانية.'; return; }
      if (d.querySelector('#fb-w').value) { close(); return; }
      try { localStorage.setItem('ka2_teacher', name); localStorage.setItem('ka2_fb_last', String(Date.now())); } catch (x) {}
      var body = { ev: 'note', name: name, kind: kind, note: note, part: part, grade: info.grade || '', term: info.term || '', type: info.type || '', page: info.page || pageTitle(), title: pageTitle(), url: location.href, device: info.device || '' };
      this.disabled = true; this.textContent = 'عم ببعت...';
      var self = this;
      fetch(URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then(function () {
          d.innerHTML = '<div class="fb-ok"><div class="fb-ic">✅</div><h3>وصلت ملاحظتك، يعطيك العافية ' + esc(name.split(' ')[0]) + '</h3><p>رح تنراجع، وإذا كانت بمحلها بنعدّل الصفحة.</p><button type="button" class="fb-cancel">إغلاق</button></div>';
          d.querySelector('.fb-cancel').onclick = close;
        })
        .catch(function () { self.disabled = false; self.textContent = 'إرسال الملاحظة'; e.textContent = 'ما وصلت، تأكد من الإنترنت وجرّب كمان مرة.'; try { localStorage.removeItem('ka2_fb_last'); } catch (x) {} });
    };
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function mount() {
    if (document.querySelector('.fb-box')) return;
    var box = el('div', { 'class': 'fb-box' });
    box.innerHTML = '<p><b>👩‍🏫 للمعلمين: عندك ملاحظة؟</b>لقيت خطأ، رقم مش مزبوط، أو عندك اقتراح؟ ابعتلنا إياه من هون.</p>';
    var b = el('button', { type: 'button', 'class': 'fb-btn' }, '📝 عندك ملاحظة؟'); b.onclick = open; box.appendChild(b);
    var f = document.querySelector('.footer');
    if (f && f.parentNode) f.parentNode.insertBefore(box, f); else document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

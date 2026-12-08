// Feedback button: the visitor writes a message, then sends it by WhatsApp or email.
// No server, no database, no cost. Edit ONLY the CONTACT lines below.
(function () {
  var CONTACT = {
    whatsapp: '255746007666',
    email: 'carlosphillips461@gmail.com'
  };

  var configured =
    /^\d{8,15}$/.test(CONTACT.whatsapp) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT.email) &&
    CONTACT.email !== 'you@example.com';

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  function init() {
    document.body.classList.add('has-fb');

    var btn = el('button', { type: 'button', class: 'fb-pill', 'aria-label': 'Send feedback' }, '💬 Feedback');
    var dlg = el('dialog', { class: 'fb-dialog' });
    var form = el('form', { method: 'dialog', class: 'fb-form' });
    var title = el('h2', {}, 'Tell us what you think');
    var hint = el('p', { class: 'fb-hint' }, 'Ideas, problems, or an occasion you want added. Thank you!');
    var ta = el('textarea', { maxlength: '1000', rows: '5', placeholder: 'Write your message here…', 'aria-label': 'Your feedback' });
    var msg = el('p', { class: 'fb-msg', role: 'status' });
    var row = el('div', { class: 'fb-row' });
    var wa = el('button', { type: 'button', class: 'fb-send fb-wa' }, 'Send on WhatsApp');
    var em = el('button', { type: 'button', class: 'fb-send fb-em' }, 'Send by email');
    var close = el('button', { type: 'button', class: 'fb-close', 'aria-label': 'Close' }, '×');
    row.appendChild(wa); row.appendChild(em);
    [close, title, hint, ta, msg, row].forEach(function (n) { form.appendChild(n); });
    dlg.appendChild(form);
    document.body.appendChild(btn);
    document.body.appendChild(dlg);

    function text() {
      return ta.value.trim();
    }
    function full() {
      return text() + '\n\n— sent from ' + location.href;
    }
    function check() {
      if (!configured) { msg.textContent = 'Feedback is not set up yet.'; return false; }
      if (text().length < 3) { msg.textContent = 'Please write a few words first.'; return false; }
      msg.textContent = '';
      return true;
    }

    wa.addEventListener('click', function () {
      if (!check()) return;
      window.open('https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(full()), '_blank', 'noopener');
    });
    em.addEventListener('click', function () {
      if (!check()) return;
      var url = 'mailto:' + CONTACT.email +
        '?subject=' + encodeURIComponent('Wish Platform feedback') +
        '&body=' + encodeURIComponent(full());
      window.open(url, '_blank', 'noopener');
    });

    btn.addEventListener('click', function () {
      msg.textContent = configured ? '' : 'Feedback is not set up yet.';
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      ta.focus();
    });
    close.addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

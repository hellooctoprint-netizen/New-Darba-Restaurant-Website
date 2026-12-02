/* Darba Restaurant - shared behavior: VIP sign-up panel, photo viewer, "open today" line */
(function () {
  function show(name, on) {
    var els = document.querySelectorAll('[data-if="' + name + '"]');
    for (var i = 0; i < els.length; i++) els[i].hidden = !on;
  }
  var state = { vipOpen: false, vipValue: '', vipNote: false };

  function render() {
    var has = state.vipValue.trim().length > 0;
    show('vipOpen', state.vipOpen);
    show('hasValue', has);
    show('noValue', !has);
    show('vipNote', state.vipNote);
  }

  window.openVip = function () { state.vipOpen = true; state.vipNote = false; render(); };
  window.closeVip = function () { state.vipOpen = false; render(); };
  window.onVipInput = function (e) { state.vipValue = e.target.value; state.vipNote = false; render(); };
  window.onVipContinue = function () {
    var v = state.vipValue.trim();
    if (!v) return;
    state.vipNote = true; render();
    var body = 'Please add me to the Darba VIP list.\n\nEmail or phone: ' + v;
    window.location.href = 'mailto:info@darbarestaurant.com?subject=' + encodeURIComponent('Darba VIP sign-up') + '&body=' + encodeURIComponent(body);
  };

  window.openPhoto = function (e, el) {
    var t = e && e.target, src = '';
    if (t && t.tagName === 'IMG') { src = t.currentSrc || t.src; }
    else if (el && window.getComputedStyle) {
      var m = /url\(["']?([^"')]+)["']?\)/.exec(window.getComputedStyle(el).backgroundImage || '');
      if (m) src = m[1];
    }
    if (!src) return;
    var img = document.getElementById('photoImg');
    if (img) img.src = src;
    show('photoOpen', true);
  };
  window.closePhoto = function () { show('photoOpen', false); };

  window.sendReservation = function (e) {
    if (e) e.preventDefault();
    function v(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
    if (!v('n') || (!v('e') && !v('p'))) { alert('Please add your name and an email or phone number so we can confirm your table.'); return; }
    var body = 'Reservation request\n\nName: ' + v('n') + '\nEmail: ' + v('e') + '\nPhone: ' + v('p') + '\nDate: ' + v('d') + '\nTime: ' + v('t') + '\nGuests: ' + v('g') + '\nNotes: ' + v('m');
    window.location.href = 'mailto:info@darbarestaurant.com?subject=' + encodeURIComponent('Table reservation request') + '&body=' + encodeURIComponent(body);
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { window.closePhoto(); window.closeVip(); }
  });

  function openLine() {
    var el = document.getElementById('openLine');
    if (!el) return;
    var n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }));
    var d = n.getDay(), h = n.getHours() + n.getMinutes() / 60, txt;
    if (d === 0) txt = 'Closed today · Opens Monday 9:30 AM';
    else {
      var close = d >= 5 ? 22 : 20, label = d >= 5 ? '10:00 PM' : '8:00 PM';
      if (h < 9.5) txt = 'Opens today at 9:30 AM';
      else if (h < close) txt = 'Open today until ' + label;
      else txt = d === 6 ? 'Closed now · Opens Monday 9:30 AM' : 'Closed now · Opens tomorrow 9:30 AM';
    }
    el.textContent = txt;
  }

  function init() { render(); openLine(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

function darbaDirections(e){
  e.preventDefault();
  var q=document.getElementById('map-from').value.trim();
  var dest='2219 Gravois Ave, St. Louis, MO 63104';
  var f=document.getElementById('darba-map');
  if(!f)return false;
  f.src=q?'https://www.google.com/maps?saddr='+encodeURIComponent(q)+'&daddr='+encodeURIComponent(dest)+'&output=embed'
         :'https://www.google.com/maps?q='+encodeURIComponent(dest)+'&z=16&output=embed';
  return false;
}

window.toggleNav=function(b){
  var n=document.getElementById('site-nav');if(!n)return;
  var o=n.classList.toggle('open');
  b.setAttribute('aria-expanded',o?'true':'false');
  b.setAttribute('aria-label',o?'Close menu':'Open menu');
};
document.addEventListener('click',function(e){
  var n=document.getElementById('site-nav');
  if(n&&n.classList.contains('open')&&e.target.closest&&e.target.closest('#site-nav a')){n.classList.remove('open')}
});

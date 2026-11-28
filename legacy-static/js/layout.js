// Shared header + footer, mobile menu, hero slider and admission popup.
(function () {
  var NAME = 'Northfield Academy';

  var header =
    '<div class="top-strip"></div>' +
    '<header class="site-header">' +
    '  <a class="brand" href="index.html">' +
    '    <img src="images/logo.svg" alt="' + NAME + ' logo">' +
    '    <div class="brand-text"><span class="name">' + NAME + '</span>' +
    '    <span class="aff">Expert Coaching for Grades 6-12, Est. 2008</span></div>' +
    '  </a>' +
    '  <div class="quick">' +
    '    <a href="student-corner.html#alumni"><i class="fa-solid fa-user-group"></i>Alumni Form</a>' +
    '  </div>' +
    '</header>' +
    '<nav class="main-nav" id="mainNav">' +
    '  <button class="menu-toggle" aria-label="Menu"><i class="fa-solid fa-bars"></i> Menu</button>' +
    '  <ul>' +
    '    <li><a href="about.html">About</a><div class="sub">' +
    '      <a href="about.html">About Us</a><a href="about.html#director">Director\'s Message</a>' +
    '      <a href="about.html#faculty">Our Faculty</a><a href="about.html#accreditation">Accreditation</a></div></li>' +
    '    <li><a href="admission.html">Admission</a><div class="sub">' +
    '      <a href="admission.html#why">Why Northfield</a><a href="admission.html#procedure">Procedure</a>' +
    '      <a href="admission.html#fees">Fee Structure</a><a href="admission.html#materials">Study Material</a></div></li>' +
    '    <li><a href="student-corner.html">Student Corner</a><div class="sub">' +
    '      <a href="student-corner.html">Academic Life</a><a href="student-corner.html#cocurricular">Co-Curricular</a>' +
    '      <a href="student-corner.html#alumni">Alumni</a></div></li>' +
    '    <li><a href="facilities.html">Facilities</a></li>' +
    '    <li><a href="gallery.html">Gallery</a></li>' +
    '    <li><a href="career.html">Career</a></li>' +
    '    <li><a href="contact.html">Contact Us</a></li>' +
    '  </ul>' +
    '</nav>';

  var footer =
    '<footer class="site-footer">' +
    '  <div class="fcol c1"><div class="links"><a href="about.html">About</a><a href="facilities.html">Academics</a><a href="admission.html">Admissions</a></div>' +
    '    <div class="bottom">221 Ridgeway Avenue, Northfield<br>hello@northfieldacademy.example</div></div>' +
    '  <div class="fcol c2"><img class="logo" src="images/logo.svg" alt="' + NAME + '"><div class="bottom"></div></div>' +
    '  <div class="fcol c3">' +
    '    <div class="bottom">&copy; 2026 ' + NAME + '. All Rights Reserved.<br>Maintained by the Northfield Web Team</div></div>' +
    '</footer><div class="yellow-end"></div>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  /* mobile menu */
  var nav = document.getElementById('mainNav');
  if (nav) nav.querySelector('.menu-toggle').addEventListener('click', function () { nav.classList.toggle('open'); });

  /* hero slider */
  var slides = document.querySelectorAll('.slide');
  if (slides.length) {
    var dotsBox = document.querySelector('.hero .dots');
    var i = 0, timer;
    slides.forEach(function (_, n) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Slide ' + (n + 1));
      b.addEventListener('click', function () { go(n); });
      dotsBox.appendChild(b);
    });
    var dots = dotsBox.querySelectorAll('button');
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === i); dots[k].classList.toggle('on', k === i); });
      clearInterval(timer);
      timer = setInterval(function () { go(i + 1); }, 5000);
    }
    document.querySelector('.hero .prev').addEventListener('click', function () { go(i - 1); });
    document.querySelector('.hero .next').addEventListener('click', function () { go(i + 1); });
    go(0);
  }

  /* admission popup (home page only) */
  var ov = document.getElementById('popup');
  if (ov) {
    var seen = false;
    try { seen = sessionStorage.getItem('nfPopup') === '1'; } catch (e) {}
    if (!seen) setTimeout(function () { ov.classList.add('show'); }, 600);
    var close = function () {
      ov.classList.remove('show');
      try { sessionStorage.setItem('nfPopup', '1'); } catch (e) {}
    };
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.x').addEventListener('click', close);
  }

  /* Enquiry: floating button + form popup. The form posts to /api/enquiry (see server.js). */
  var HONEYPOT = '<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">';

  document.body.insertAdjacentHTML('beforeend',
    '<a class="enq-float" href="#" data-enquiry aria-label="Enquire now" title="Enquire now"><i class="fa-solid fa-comment-dots"></i></a>' +
    '<div class="overlay" id="enqModal" role="dialog" aria-label="Admission enquiry">' +
    '  <div class="modal enq">' +
    '    <button class="x" type="button" aria-label="Close">&times;</button>' +
    '    <div class="enq-head"><i class="fa-solid fa-envelope-open-text"></i><div><h3>Admission Enquiry</h3>' +
    '      <p>Fill in the details and we will get back to you shortly.</p></div></div>' +
    '    <form class="form" data-enq-form>' + HONEYPOT +
    '      <label>Student\'s name<input required type="text" name="student" data-label="Student name" placeholder="Full name"></label>' +
    '      <label>Parent\'s name<input type="text" name="parent" data-label="Parent name" placeholder="Parent / guardian"></label>' +
    '      <label>Phone number<input required type="tel" name="phone" data-label="Phone" placeholder="Your mobile number"></label>' +
    '      <label>Class<select name="grade" data-label="Class"><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select></label>' +
    '      <label>Message (optional)<textarea name="message" data-label="Message" placeholder="Tell us about your goals"></textarea></label>' +
    '      <button class="btn send-btn" type="submit">Send</button>' +
    '      <div class="ok">Thank you! We have received your enquiry and will contact you soon.</div>' +
    '      <div class="err">Sorry, we could not send your enquiry. Please try again in a moment.</div>' +
    '    </form>' +
    '  </div>' +
    '</div>');

  var enq = document.getElementById('enqModal');
  function closeEnq() { enq.classList.remove('show'); }
  function openEnq() {
    var p = document.getElementById('popup');
    if (p) p.classList.remove('show');
    enq.classList.add('show');
    var first = enq.querySelector('input');
    if (first) setTimeout(function () { first.focus(); }, 50);
  }
  enq.addEventListener('click', function (e) { if (e.target === enq) closeEnq(); });
  enq.querySelector('.x').addEventListener('click', closeEnq);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeEnq(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-enquiry]');
    if (t) { e.preventDefault(); openEnq(); }
  });

  document.querySelectorAll('form[data-enq-form]').forEach(function (fm) {
    fm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = fm.querySelector('.ok'), bad = fm.querySelector('.err'), btn = fm.querySelector('.send-btn');
      var data = {};
      fm.querySelectorAll('[name]').forEach(function (el) { data[el.name] = (el.value || '').trim(); });
      ok.style.display = 'none'; bad.style.display = 'none';
      var label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending...';
      fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return r.ok && j.ok; }); })
        .catch(function () { return false; })
        .then(function (sent) {
          btn.disabled = false; btn.textContent = label;
          if (sent) { ok.style.display = 'block'; fm.reset(); } else { bad.style.display = 'block'; }
        });
    });
  });

  /* demo forms: show confirmation instead of submitting */
  document.querySelectorAll('form[data-demo]').forEach(function (fm) {
    fm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = fm.querySelector('.ok');
      if (ok) ok.style.display = 'block';
      fm.reset();
    });
  });
})();

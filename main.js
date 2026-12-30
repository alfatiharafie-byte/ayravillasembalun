(function () {
  var C = CONFIG, cur = location.pathname.split('/').pop() || 'index.html';
  var P = [['index.html','Home'],['profile.html','Villa Profile'],['facilities.html','Facilities'],['packages.html','Packages'],['reservation.html','Reservation']];
  var I = {
    ig: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>'
  };
  var links = P.map(function (p) { return '<li><a href="' + p[0] + '"' + (p[0] === cur ? ' class="on" aria-current="page"' : '') + '>' + p[1] + '</a></li>'; }).join('');
  var top = document.getElementById('top');
  if (top) top.innerHTML = '<div class="bar"><a class="brand" href="index.html"><img src="images/logo-icon.png" alt="Logo Ayra Villa"><span>Ayra Villa<small>Sembalun</small></span></a>' +
    '<button id="burger" aria-label="Buka menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
    '<nav id="menu"><ul>' + links + '</ul><a class="btn sm" href="reservation.html">Book Now</a></nav></div>';
  var foot = document.getElementById('foot');
  if (foot) foot.innerHTML = '<div class="fgrid"><div><img class="flogo" src="images/logo-icon.png" alt="Logo Ayra Villa"><h3>Ayra Villa Sembalun</h3><p>Experience Rinjani, Feel at Home.</p><p>Sembalun, Lombok</p></div>' +
    '<div><h4>Quick Links</h4><ul>' + links.replace(/ class="on" aria-current="page"/, '') + '</ul></div>' +
    '<div><h4>Connect</h4><ul><li><a href="' + C.ig + '" target="_blank" rel="noopener"><span data-i="ig"></span> Instagram</a></li>' +
    '<li><a href="' + C.maps + '" target="_blank" rel="noopener">Google Maps</a></li>' +
    '<li><a href="https://wa.me/' + C.wa + '" target="_blank" rel="noopener">WhatsApp ' + C.waDisplay + '</a></li></ul></div></div>' +
    '<p class="copy">© ' + new Date().getFullYear() + ' Ayra Villa Sembalun. All rights reserved.</p>';
  document.querySelectorAll('[data-i]').forEach(function (e) { e.innerHTML = I[e.dataset.i]; });
  document.querySelectorAll('[data-ig]').forEach(function (e) { e.href = C.ig; e.target = '_blank'; e.rel = 'noopener'; });
  document.querySelectorAll('[data-maps]').forEach(function (e) { e.href = C.maps; e.target = '_blank'; e.rel = 'noopener'; });

  document.querySelectorAll('[data-price]').forEach(function (e) { e.textContent = C.packages[0].price; });

  var b = document.getElementById('burger'), m = document.getElementById('menu');
  if (b) b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });

  var box = document.getElementById('pkgs');
  if (box) box.innerHTML = C.packages.map(function (p) {
    return '<article class="card pkg"><h3>' + p.name + '</h3><p class="dur">' + p.nights + '</p><p class="price">' + (p.was ? '<s>' + p.was + '</s> ' : '') + p.price + '</p><p>' + p.desc +
      '</p><ul>' + p.includes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><a class="btn" href="reservation.html?paket=' + p.id + '">Book This Package</a></article>';
  }).join('');

  document.addEventListener('click', function (e) {
    var z = e.target.closest('img.zoom');
    if (z) {
      var l = document.createElement('div'); l.className = 'lb'; l.innerHTML = '<img src="' + z.src + '" alt="' + z.alt + '">';
      l.onclick = function () { l.remove(); }; document.body.appendChild(l); return;
    }
    var a = e.target.closest('a');
    if (a && !a.target && a.origin === location.origin && a.getAttribute('href') && a.getAttribute('href')[0] !== '#' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(function () { location.href = a.href; }, 220);
    }
  });
  document.addEventListener('keydown', function (e) { var l = document.querySelector('.lb'); if (e.key === 'Escape' && l) l.remove(); });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });
})();

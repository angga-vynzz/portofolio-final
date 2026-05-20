    // ── SAFE STORAGE (avoid crashes jika localStorage diblokir) ──
    var _mem = {};
    function sGet(k){try{return localStorage.getItem(k);}catch(e){return _mem[k]||null;}}
    function sSet(k,v){try{localStorage.setItem(k,v);}catch(e){_mem[k]=v;}}

    // ── THEME ──
    var html = document.documentElement;
    var themeSwitch = document.getElementById('themeSwitch');
    var themeIcon = themeSwitch.querySelector('i');
    function setThemeIcon(t){ themeIcon.className = t==='dark'?'fas fa-moon':'fas fa-sun'; }
    var savedTheme = sGet('pf-theme')||'light';
    html.setAttribute('data-theme', savedTheme);
    setThemeIcon(savedTheme);
    themeSwitch.addEventListener('click', function(){
      var next = html.getAttribute('data-theme')==='light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      sSet('pf-theme', next);
      setThemeIcon(next);
    });

    // ── SIDEBAR TOGGLE ──
    var sidebar    = document.getElementById('sidebar');
    var mainC      = document.getElementById('mainC');
    var menuToggle = document.getElementById('menuToggle');
    var menuIcon   = document.getElementById('menuIcon');
    var overlay    = document.getElementById('sOverlay');

    function isMob(){ return window.innerWidth <= 900; }
    function setIcon(open){ menuIcon.className = open ? 'fas fa-xmark' : 'fas fa-bars'; }

    function initSidebar(){
      if(isMob()){
        sidebar.classList.remove('collapsed','mob-open');
        mainC.classList.remove('wide');
        overlay.classList.remove('show');
        setIcon(false);
      } else {
        var closed = sGet('pf-sidebar')==='closed';
        sidebar.classList.toggle('collapsed', closed);
        mainC.classList.toggle('wide', closed);
        setIcon(!closed);
      }
    }
    initSidebar();
    window.addEventListener('resize', initSidebar);

    menuToggle.addEventListener('click', function(){
      if(isMob()){
        var isOpen = sidebar.classList.contains('mob-open');
        sidebar.classList.toggle('mob-open', !isOpen);
        overlay.classList.toggle('show', !isOpen);
        setIcon(!isOpen);
      } else {
        var isClosed = sidebar.classList.contains('collapsed');
        sidebar.classList.toggle('collapsed', !isClosed);
        mainC.classList.toggle('wide', !isClosed);
        sSet('pf-sidebar', isClosed ? 'open' : 'closed');
        setIcon(isClosed);
      }
    });

    overlay.addEventListener('click', function(){
      sidebar.classList.remove('mob-open');
      overlay.classList.remove('show');
      setIcon(false);
    });

    // ── SMOOTH SCROLL ──
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var t = document.querySelector(a.getAttribute('href'));
        if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); if(isMob()){sidebar.classList.remove('mob-open');overlay.classList.remove('show');setIcon(false);} }
      });
    });

    // ── RIGHT NAV ACTIVE ──
    var navSections = document.querySelectorAll('section[id]');
    function setActive(){
      var cur = 'hero';
      navSections.forEach(function(s){ if(window.scrollY+100>=s.offsetTop) cur=s.id; });
      document.querySelectorAll('.r-nav a').forEach(function(a){ a.classList.toggle('active', a.getAttribute('href')==='#'+cur); });
    }
    window.addEventListener('scroll', setActive, {passive:true});
    setActive();

    // ── SKILL BAR ANIMATION — DIPERBAIKI, TIDAK ERROR ──
    function animateBars(scope){
      if(!scope) return;
      // .bar-fill untuk sidebar, .sp-f untuk skill cards
      var bars = scope.querySelectorAll('.bar-fill, .sp-f');
      bars.forEach(function(bar){
        var w = bar.getAttribute('data-w');
        if(w !== null && w.trim() !== ''){
          bar.style.width = parseFloat(w) + '%';
        }
      });
    }

    // Sidebar bars: langsung animasi setelah DOM siap
    setTimeout(function(){ animateBars(document.getElementById('sidebar')); }, 350);

    // Skills section: animasi saat scroll ke section (IntersectionObserver)
    var skillSec = document.getElementById('skills');
    if(skillSec){
      if('IntersectionObserver' in window){
        var skillDone = false;
        new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting && !skillDone){
              skillDone = true;
              animateBars(skillSec);
            }
          });
        }, {threshold: 0.1}).observe(skillSec);
      } else {
        // Fallback: langsung jalankan setelah 1 detik
        setTimeout(function(){ animateBars(skillSec); }, 1000);
      }
    }

    // ── PDF VIEWER (tombol Download CV & Read More) ──
    var readMoreBtn = document.getElementById('readMoreBtn');
    var dlCvBtn     = document.getElementById('dlCvBtn');
    var pdfOverlay  = document.getElementById('pdfOverlay');
    var pdfClose    = document.getElementById('pdfClose');
    var pdfFrame    = document.getElementById('pdfFrame');

    function openPDF(){
      pdfFrame.src = 'My Journey Creating a Portfolio Website.pdf';
      pdfOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
    function closePDF(){
      pdfOverlay.classList.remove('show');
      pdfFrame.src = '';
      document.body.style.overflow = '';
    }
    readMoreBtn.addEventListener('click', function(e){ e.preventDefault(); openPDF(); });
    dlCvBtn.addEventListener('click', openPDF);
    pdfClose.addEventListener('click', closePDF);
    pdfOverlay.addEventListener('click', function(e){ if(e.target===pdfOverlay) closePDF(); });

    // ── MAP VIEWER (tombol klik peta) ──
    var openMapBtn = document.getElementById('openMapBtn');
    var mapOverlay = document.getElementById('mapOverlay');
    var mapClose   = document.getElementById('mapClose');
    var mapFrame   = document.getElementById('mapFrame');
    var MAP_SRC    = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2512.5296703267054!2d110.4924947831223!3d-7.4251688701695695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a7b815ae35ecb%3A0x54c7bbe54f9ab298!2sDk%20MagaK.%20Ds%20NGADIROJO.%20GLADAKSARI!5e0!3m2!1sid!2sid!4v1778069702294!5m2!1sid!2sid";

    function openMap(){
      mapFrame.src = MAP_SRC;
      mapOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
    function closeMap(){
      mapOverlay.classList.remove('show');
      mapFrame.src = '';
      document.body.style.overflow = '';
    }
    openMapBtn.addEventListener('click', openMap);
    mapClose.addEventListener('click', closeMap);
    mapOverlay.addEventListener('click', function(e){ if(e.target===mapOverlay) closeMap(); });

    // ── SEND MESSAGE (tombol kontak) ──
    var sendMsgBtn = document.getElementById('sendMsgBtn');
    var msgSuccess = document.getElementById('msgSuccess');
    sendMsgBtn.addEventListener('click', function(){
      var name  = document.getElementById('ctName').value.trim();
      var email = document.getElementById('ctEmail').value.trim();
      if(!name || !email){ alert('Mohon isi nama dan email terlebih dahulu.'); return; }
      sendMsgBtn.disabled = true;
      sendMsgBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
      setTimeout(function(){
        sendMsgBtn.disabled = false;
        sendMsgBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        msgSuccess.classList.add('show');
        document.getElementById('ctName').value = '';
        document.getElementById('ctEmail').value = '';
        document.getElementById('ctSubject').value = '';
        document.getElementById('ctMsg').value = '';
        setTimeout(function(){ msgSuccess.classList.remove('show'); }, 4000);
      }, 1200);
    });

    // ── TYPING ANIMATION ──
    function typeText(el, text, speed, onDone) {
      el.textContent = '';
      // Add cursor
      var cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      el.appendChild(cursor);
      el.style.opacity = '1';
      el.classList.remove('type-hidden');

      var i = 0;
      function tick() {
        if (i < text.length) {
          // Insert character before cursor
          el.insertBefore(document.createTextNode(text[i]), cursor);
          i++;
          setTimeout(tick, speed + Math.random() * 30);
        } else {
          // Remove cursor when done
          cursor.remove();
          if (onDone) onDone();
        }
      }
      tick();
    }

    // Chain: greet → name → title → desc
    var tGreet = document.getElementById('typeGreet');
    var tName  = document.getElementById('typeName');
    var tTitle = document.getElementById('typeTitle');
    var tDesc  = document.getElementById('typeDesc');
    var tBtn   = document.querySelector('.hero-left .btn-p');
    if(tBtn) tBtn.style.opacity = '0';

    setTimeout(function() {
      typeText(tGreet, 'Hello, I Am', 70, function() {
        setTimeout(function() {
          typeText(tName, "I'm Angga Xpplg 3", 55, function() {
            setTimeout(function() {
              typeText(tTitle, 'Front-end Developer', 50, function() {
                setTimeout(function() {
                  typeText(tDesc, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et, volutpat feugiat placerat lobortis. Natoque rutrum semper sed suspendisse nunc lectus.', 18, function() {
                    // Fade in button
                    if(tBtn){ tBtn.style.transition='opacity .5s'; tBtn.style.opacity='1'; }
                  });
                }, 200);
              });
            }, 150);
          });
        }, 200);
      });
    }, 400);

    // ── ESC menutup overlay ──
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closePDF(); closeMap(); } });

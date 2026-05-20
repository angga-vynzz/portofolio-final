    // ── SAFE STORAGE ──
    var _mem = {};
    function sGet(k){try{return localStorage.getItem(k);}catch(e){return _mem[k]||null;}}
    function sSet(k,v){try{localStorage.setItem(k,v);}catch(e){_mem[k]=v;}}

    // ── WELCOME SPLASH SCREEN ──
    (function(){
      var splash = document.getElementById('welcomeSplash');
      if(!splash) return;
      setTimeout(function(){
        splash.classList.add('splash-out');
        setTimeout(function(){ splash.style.display='none'; }, 900);
      }, 2200);
    })();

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

    function isSidebarOpen(){
      if(isMob()) return sidebar.classList.contains('mob-open');
      return !sidebar.classList.contains('collapsed');
    }

    function updateSkillLayout(){
      var skillSection = document.getElementById('skills');
      if(!skillSection) return;
      var open = isSidebarOpen();
      // When sidebar open on desktop → wider cards look oval because of narrow grid → add class
      if(!isMob() && open){
        skillSection.classList.add('sidebar-open');
      } else {
        skillSection.classList.remove('sidebar-open');
      }
    }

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
      updateSkillLayout();
    }
    initSidebar();
    window.addEventListener('resize', function(){ initSidebar(); updateSkillLayout(); });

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
      updateSkillLayout();
    });

    overlay.addEventListener('click', function(){
      sidebar.classList.remove('mob-open');
      overlay.classList.remove('show');
      setIcon(false);
      updateSkillLayout();
    });

    // ── SMOOTH SCROLL ──
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var target = document.querySelector(a.getAttribute('href'));
        if(target){
          e.preventDefault();
          var top = target.getBoundingClientRect().top + window.pageYOffset - 10;
          window.scrollTo({top: top, behavior: 'smooth'});
          if(isMob()){sidebar.classList.remove('mob-open');overlay.classList.remove('show');setIcon(false);}
        }
      });
    });

    // ── RIGHT NAV ACTIVE ──
    var navSections = document.querySelectorAll('section[id]');
    function setActive(){
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      var winH = window.innerHeight || document.documentElement.clientHeight;
      var docH = document.documentElement.scrollHeight;
      var cur = 'hero';
      if(scrollY + winH >= docH - 60){
        cur = 'contact';
      } else {
        navSections.forEach(function(s){
          var top = s.getBoundingClientRect().top + scrollY;
          if(scrollY + 160 >= top) cur = s.id;
        });
      }
      document.querySelectorAll('.r-nav a').forEach(function(a){
        a.classList.toggle('active', a.getAttribute('href')==='#'+cur);
      });
    }
    window.addEventListener('scroll', setActive, {passive:true});
    setActive();

    // ── SKILL BAR ANIMATION ──
    function animateBars(scope){
      if(!scope) return;
      var bars = scope.querySelectorAll('.bar-fill, .sp-f');
      bars.forEach(function(bar){
        var w = bar.getAttribute('data-w');
        if(w !== null && w.trim() !== ''){
          bar.style.width = parseFloat(w) + '%';
        }
      });
    }
    setTimeout(function(){ animateBars(document.getElementById('sidebar')); }, 350);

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
        setTimeout(function(){ animateBars(skillSec); }, 1000);
      }
    }

    // ── PDF VIEWER — Download CV membuka cv_angga.pdf ──
    var readMoreBtn = document.getElementById('readMoreBtn');
    var dlCvBtn     = document.getElementById('dlCvBtn');
    var pdfOverlay  = document.getElementById('pdfOverlay');
    var pdfClose    = document.getElementById('pdfClose');
    var pdfFrame    = document.getElementById('pdfFrame');
    var pdfTitle    = document.getElementById('pdfTitle');

    function openPDF(file, title){
      pdfFrame.src = file;
      if(pdfTitle) pdfTitle.textContent = title || file;
      pdfOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
    function closePDF(){
      pdfOverlay.classList.remove('show');
      pdfFrame.src = '';
      document.body.style.overflow = '';
    }
    if(readMoreBtn) readMoreBtn.addEventListener('click', function(e){ e.preventDefault(); openPDF('My Journey Creating a Portfolio Website.pdf','My Journey Creating a Portfolio Website'); });
    if(dlCvBtn) dlCvBtn.addEventListener('click', function(){ openPDF('cv_angga.pdf','CV — Angga'); });
    if(pdfClose) pdfClose.addEventListener('click', closePDF);
    if(pdfOverlay) pdfOverlay.addEventListener('click', function(e){ if(e.target===pdfOverlay) closePDF(); });

    // ── MAP VIEWER ──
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
    if(openMapBtn) openMapBtn.addEventListener('click', openMap);
    if(mapClose) mapClose.addEventListener('click', closeMap);
    if(mapOverlay) mapOverlay.addEventListener('click', function(e){ if(e.target===mapOverlay) closeMap(); });

    // ── SEND MESSAGE ──
    var sendMsgBtn = document.getElementById('sendMsgBtn');
    var msgSuccess = document.getElementById('msgSuccess');
    if(sendMsgBtn) sendMsgBtn.addEventListener('click', function(){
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

    // ── TYPING ANIMATION (USER REQUEST) ──
    // Atas (Hello, I Am / I'm Angga Xpplg 3 / Front-end Developer) dibuat statis (tidak hapus/erase)
    // Bawah (typeDesc) tetap ketik lalu hilang/erase (looping)

    var tBtn = document.querySelector('.hero-left .btn-p');

    // Teks atas statis
    var STATIC_TOP = [
      { el: 'typeGreet',  text: 'Hello, I Am' },
      { el: 'typeName',   text: "I'm Angga Xpplg 3" },
      { el: 'typeTitle',  text: 'Front-end Developer' }
    ];

    STATIC_TOP.forEach(function(line){
      var el = document.getElementById(line.el);
      if(!el) return;
      el.textContent = line.text;
      el.style.opacity = '1';
      el.classList.remove('type-hidden');
    });

    // Button tetap muncul setelah splash
    if(tBtn){
      tBtn.style.opacity = '0';
      setTimeout(function(){
        tBtn.style.transition = 'opacity .5s';
        tBtn.style.opacity = '1';
      }, 2500);
    }

    // Desc tetap ketik lalu erase (loop)
    var DESC_TEXT = 'Saya adalah pribadi yang kreatif, aktif, dan suka mencoba hal baru. Menyukai seni, desain, dan teknologi.';

    function typeTextLoopOnce(elId, text, speed, onDone) {
      var el = document.getElementById(elId);
      if(!el) { if(onDone) onDone(); return; }

      el.textContent = '';
      el.style.opacity = '1';
      el.classList.remove('type-hidden');

      var cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      el.appendChild(cursor);

      var i = 0;
      function tick() {
        if (i < text.length) {
          el.insertBefore(document.createTextNode(text[i]), cursor);
          i++;
          setTimeout(tick, speed + Math.random() * 30);
        } else {
          setTimeout(function(){ erase(); }, 1800);
        }
      }

      function erase() {
        var nodes = Array.from(el.childNodes).filter(function(n){ return n.nodeType === 3; });
        if(nodes.length === 0){ cursor.remove(); if(onDone) onDone(); return; }
        var lastNode = nodes[nodes.length - 1];
        if(lastNode.textContent.length > 0){
          lastNode.textContent = lastNode.textContent.slice(0, -1);
          setTimeout(erase, 28);
        } else {
          lastNode.remove();
          setTimeout(erase, 28);
        }
      }

      tick();
    }

    function runDescTypingLoop() {
      typeTextLoopOnce('typeDesc', DESC_TEXT, 18, function(){
        setTimeout(runDescTypingLoop, 700);
      });
    }

    // Start after splash
    setTimeout(runDescTypingLoop, 2500);


    // ── ESC closes overlays ──
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closePDF(); closeMap(); } });

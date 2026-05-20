
        (function() {
            'use strict';

            const header = document.getElementById('mainHeader');
            if (header) {
                window.addEventListener('scroll', function() {
                    if (window.scrollY > 50) {
                        header.classList.add('scrolled');
                    } else {
                        header.classList.remove('scrolled');
                    }
                });
            }

            const cards = document.querySelectorAll('.card-container');
            cards.forEach(card => {
                const img = card.querySelector('.img-zoom');
                if (!img) return;
                card.addEventListener('mouseenter', () => img.classList.add('zoomed'));
                card.addEventListener('mouseleave', () => img.classList.remove('zoomed'));
            });

            document.querySelectorAll('.volunteer-card').forEach(card => {
                card.addEventListener('click', function() {
                    document.querySelectorAll('.volunteer-card').forEach(c => {
                        if (c !== this) c.classList.remove('active');
                    });
                    this.classList.toggle('active');
                });
            });

            const eventCarousel = document.getElementById('eventCarousel');
            if (eventCarousel) {
                const carousel = new bootstrap.Carousel(eventCarousel);
                const prevBtn = document.querySelector('[data-bs-target="#eventCarousel"][data-bs-slide="prev"]');
                const nextBtn = document.querySelector('[data-bs-target="#eventCarousel"][data-bs-slide="next"]');
                if (prevBtn) prevBtn.addEventListener('click', () => carousel.prev());
                if (nextBtn) nextBtn.addEventListener('click', () => carousel.next());
            }

            const backToTopBtn = document.querySelector('.back-to-top');
            if (backToTopBtn) {
                window.addEventListener('scroll', function() {
                    if (window.scrollY > 300) {
                        backToTopBtn.style.visibility = 'visible';
                        backToTopBtn.style.opacity = '1';
                    } else {
                        backToTopBtn.style.visibility = 'hidden';
                        backToTopBtn.style.opacity = '0';
                    }
                });
                backToTopBtn.style.visibility = 'hidden';
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.transition = 'visibility 0.3s, opacity 0.3s';
                backToTopBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }

            const donateForm = document.querySelector('#donateModal form');
            if (donateForm) {
                donateForm.addEventListener('submit', function(event) {
                    event.preventDefault();
                    const nameInput = document.getElementById('donorName');
                    const emailInput = document.getElementById('donorEmail');
                    const amountInput = document.getElementById('donationAmount');
                    const donorName = nameInput.value.trim();
                    const donorEmail = emailInput.value.trim();
                    const donationAmount = amountInput.value;
                    if (!donorName) { alert('Mohon isi nama lengkap Anda.'); return; }
                    if (!donorEmail || !/^\S+@\S+\.\S+$/.test(donorEmail)) { alert('Mohon isi alamat email yang valid.'); return; }
                    if (!donationAmount || isNaN(parseInt(donationAmount)) || parseInt(donationAmount) < 10000) { alert('Minimal donasi Rp 10.000.'); return; }
                    alert(`Terima kasih ${donorName}! Donasi sebesar Rp ${parseInt(donationAmount).toLocaleString('id-ID')} sedang diproses.`);
                    const modalElement = document.getElementById('donateModal');
                    const modalInstance = bootstrap.Modal.getInstance(modalElement);
                    if (modalInstance) modalInstance.hide();
                    donateForm.reset();
                });
            }

            document.querySelectorAll('a[href^="#"]:not([href="#"]):not([data-bs-toggle])').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        e.preventDefault();
                        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        })();
    
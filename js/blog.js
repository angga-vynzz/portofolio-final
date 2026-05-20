
  AOS.init({ duration: 800, once: true });

  // Navigasi ke article.html dengan parameter id
  function navigateToArticle(articleId) {
    window.location.href = `article.html?id=${articleId}`;
  }

  function subscribeNewsletter() {
    const emailInput = document.querySelector('.newsletter-form input');
    const email = emailInput.value.trim();
    if (email && email.includes('@') && email.includes('.')) {
      alert('✨ Thanks for subscribing! Stay tuned for aqua waves.');
      emailInput.value = '';
    } else if (email) {
      alert('📧 Please enter a valid email address.');
    } else {
      alert('📧 Enter your email to join the tide.');
    }
  }

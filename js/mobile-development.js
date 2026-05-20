
  AOS.init({ duration: 800, once: true });

  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalIcon = document.getElementById('modalIcon');
  const modalBody = document.getElementById('modalBody');

  window.closeModal = function() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });

  function showServiceDetails(service) {
    const details = {
      'iOS Development': { icon: 'fab fa-apple', title: '🍎 iOS Development', description: 'High‑performance native apps for the Apple ecosystem.', features: ['Swift & SwiftUI','iPhone, iPad, Watch','ARKit & Core Data','App Store submission','Regular updates'], benefits: 'Seamless Apple experiences following Human Interface Guidelines.' },
      'Android Development': { icon: 'fab fa-android', title: '🤖 Android Development', description: 'Powerful Kotlin apps for diverse devices.', features: ['Kotlin & Jetpack Compose','Material Design 3','Google Play deployment','Firebase integration','Offline support'], benefits: 'Optimized for thousands of device configurations.' },
      'Cross-Platform': { icon: 'fas fa-code-branch', title: '📱 Cross-Platform', description: 'React Native & Flutter — save time, keep quality.', features: ['Single codebase','Native performance','Hot reload','Access to device features'], benefits: 'Faster development without sacrificing user experience.' },
      'App Design': { icon: 'fas fa-pencil-ruler', title: '🎨 UI/UX Design', description: 'Intuitive interfaces users love.', features: ['User‑centered design','Figma prototypes','Platform guidelines','Usability testing'], benefits: 'Engaging designs that boost retention.' },
      'App Maintenance': { icon: 'fas fa-screwdriver-wrench', title: '🔧 Maintenance', description: 'Keep your app healthy and secure.', features: ['Bug fixes','OS updates','Performance tuning','Crash monitoring'], benefits: 'Peace of mind with ongoing support.' },
      'App Store Optimization': { icon: 'fas fa-arrow-trend-up', title: '📈 ASO Services', description: 'Get discovered by more users.', features: ['Keyword optimization','A/B testing','Review management','Competitor analysis'], benefits: 'Increase organic downloads significantly.' }
    };
    const data = details[service];
    if(data) {
      modalIcon.className = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `<p style="font-size:1.1rem;margin-bottom:20px;">${data.description}</p><h3>✨ Features</h3><ul>${data.features.map(f=>`<li>${f}</li>`).join('')}</ul><h3>💡 Benefits</h3><p>${data.benefits}</p><div style="margin-top:30px;padding:20px;background:#e0f4f2;border-radius:20px;text-align:center"><p>🚀 Ready to build? <strong>hello@softcore.com</strong></p></div>`;
      modal.classList.add('active');
    }
  }

  function showPlatformInfo(platform) {
    const info = {
      'iOS': { icon: 'fab fa-apple', title: '📱 iOS Platform', description: 'Full Apple ecosystem development.', features: ['Swift & SwiftUI','Core Data/CloudKit','ARKit','WidgetKit','TestFlight'], benefits: 'Polished, high‑performance apps.' },
      'Android': { icon: 'fab fa-android', title: '🤖 Android Platform', description: 'Comprehensive Android development.', features: ['Kotlin','Jetpack Compose','Room Database','WorkManager','Google Play Console'], benefits: 'Scalable and maintainable architecture.' },
      'Cross-Platform': { icon: 'fab fa-react', title: '⚡ React Native', description: 'Build once, deploy everywhere.', features: ['React Native CLI / Expo','Native modules','React Navigation','CodePush'], benefits: 'Fast iteration with near‑native results.' }
    };
    const data = info[platform];
    if(data) {
      modalIcon.className = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `<p>${data.description}</p><h3>🛠️ Capabilities</h3><ul>${data.features.map(f=>`<li>${f}</li>`).join('')}</ul><h3>💡 Why this platform</h3><p>${data.benefits}</p>`;
      modal.classList.add('active');
    }
  }

  function showProjectDetails(project) {
    const projects = {
      'Fitness App': { icon: 'fas fa-heart-pulse', title: '🏃 FitTrack Pro', description: 'Health & fitness tracker with 1M+ downloads.', details: ['GPS workout tracking','AI training plans','Nutrition logging','Wearable sync'], tech: 'React Native, Node.js, TensorFlow Lite', result: '4.8★ rating across stores.' },
      'E-Commerce App': { icon: 'fas fa-bag-shopping', title: '🛍️ ShopEasy', description: 'E‑commerce with AR preview.', details: ['AR product view','AI recommendations','One‑click checkout','Multi‑vendor'], tech: 'Flutter, ARKit/ARCore, Firebase', result: '45% conversion increase.' },
      'Finance App': { icon: 'fas fa-chart-pie', title: '💰 WealthWise', description: 'Personal finance with AI insights.', details: ['Auto categorization','Portfolio tracking','AI predictions','Bank‑level security'], tech: 'Swift, Kotlin, Python, PostgreSQL', result: 'Users save 23% more monthly.' }
    };
    const data = projects[project];
    if(data) {
      modalIcon.className = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `<p>${data.description}</p><h3>✨ Features</h3><ul>${data.details.map(d=>`<li>${d}</li>`).join('')}</ul><h3>🛠️ Tech</h3><p style="background:#e0f2f5;padding:10px;border-radius:16px;">${data.tech}</p><h3>🏆 Result</h3><p style="color:#0f7a7a;font-weight:600;">${data.result}</p>`;
      modal.classList.add('active');
    }
  }

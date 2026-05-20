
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
      'Frontend Development': { icon: 'fas fa-laptop-code', title: '🎨 Frontend', description: 'Stunning, responsive interfaces.', features: ['React, Vue, Angular','SEO optimized','PWA ready','Performance tuning'], benefits: 'Engaging user experiences that convert.', tech: 'React, Vue, TypeScript, Tailwind, Next.js' },
      'Backend Development': { icon: 'fas fa-server', title: '⚙️ Backend', description: 'Scalable server‑side systems.', features: ['REST & GraphQL APIs','Microservices','Auth (OAuth, JWT)','Caching & queues'], benefits: 'High availability and maintainability.', tech: 'Node.js, Python, Java, PostgreSQL, MongoDB' },
      'Full-Stack Development': { icon: 'fas fa-code', title: '🚀 Full‑Stack', description: 'Complete web applications.', features: ['End‑to‑end development','CI/CD pipelines','Cloud deployment','Testing'], benefits: 'One team, seamless delivery.', tech: 'MERN, Next.js, T3 Stack' },
      'E-Commerce Solutions': { icon: 'fas fa-bag-shopping', title: '🛍️ E‑Commerce', description: 'Custom online stores.', features: ['Payment integration','Inventory management','Order tracking','Analytics'], benefits: 'Increase conversion and AOV.', tech: 'Shopify, WooCommerce, Medusa' },
      'CMS Development': { icon: 'fas fa-pen-to-square', title: '📝 CMS', description: 'Easy content management.', features: ['Custom WordPress themes','Headless CMS','SEO tools','Multi‑language'], benefits: 'Empower your team.', tech: 'WordPress, Strapi, Sanity' },
      'Web App Development': { icon: 'fas fa-mobile-screen', title: '📱 PWA', description: 'App‑like web experiences.', features: ['Offline support','Push notifications','Installable','Fast loading'], benefits: 'Native feel, single codebase.', tech: 'Workbox, Service Workers, Next.js' }
    };
    const data = details[service];
    if(data) {
      modalIcon.className = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `<p>${data.description}</p><h3>✨ Features</h3><ul>${data.features.map(f=>`<li>${f}</li>`).join('')}</ul><h3>💡 Benefits</h3><p>${data.benefits}</p><h3>🛠️ Tech</h3><p style="background:#e0f2f5;padding:10px;border-radius:16px;">${data.tech}</p><div style="margin-top:30px;padding:20px;background:#e0f4f2;border-radius:20px;text-align:center"><p>✨ hello@softcore.com</p></div>`;
      modal.classList.add('active');
    }
  }

  function showTechInfo(tech) {
    const techDetails = {
      'React': { icon: 'fab fa-react', title: '⚛️ React', description: 'Leading UI library.', expertise: ['Custom hooks','Next.js','Redux/Zustand','Testing'], projects: '50+ production apps' },
      'Vue.js': { icon: 'fab fa-vuejs', title: '💚 Vue.js', description: 'Progressive framework.', expertise: ['Composition API','Pinia','Nuxt.js','Vite'], projects: '30+ Vue apps' },
      'Node.js': { icon: 'fab fa-node-js', title: '🟢 Node.js', description: 'Scalable backend.', expertise: ['Express/NestJS','GraphQL','Microservices','WebSockets'], projects: '60+ backends' },
      'Python': { icon: 'fab fa-python', title: '🐍 Python', description: 'Versatile language.', expertise: ['Django/FastAPI','Data processing','ML integration','Automation'], projects: '40+ services' },
      'MongoDB': { icon: 'fas fa-database', title: '🍃 MongoDB', description: 'Flexible NoSQL.', expertise: ['Schema design','Aggregation','Atlas','Indexing'], projects: '45+ apps' },
      'AWS': { icon: 'fas fa-cloud', title: '☁️ AWS', description: 'Cloud platform.', expertise: ['EC2, S3, Lambda','RDS/DynamoDB','Auto‑scaling','Cost optimization'], projects: '50+ deployments' }
    };
    const data = techDetails[tech];
    if(data) {
      modalIcon.className = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `<p>${data.description}</p><h3>🔧 Expertise</h3><ul>${data.expertise.map(e=>`<li>${e}</li>`).join('')}</ul><p style="font-weight:600;color:#0f7a7a;">${data.projects}</p>`;
      modal.classList.add('active');
    }
  }

  window.contactUs = function() {
    modalIcon.className = 'fas fa-headset';
    modalTitle.textContent = '📞 Free Consultation';
    modalBody.innerHTML = `<p>We'd love to hear about your web project!</p><h3>📧 Contact</h3><ul style="list-style:none;padding:0;"><li><i class="fas fa-envelope" style="color:#0f9b8e;width:24px;"></i> hello@softcore.com</li><li><i class="fas fa-phone" style="color:#0f9b8e;"></i> +1 (555) 123-4567</li></ul><p style="margin-top:20px;">Response within 24h · No obligation</p>`;
    modal.classList.add('active');
  };

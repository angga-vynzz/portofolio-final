
// Initialize AOS with mobile-friendly settings
AOS.init({
  duration: 800,
  once: true,
  mirror: false,
  offset: 50,
  disable: window.innerWidth < 768 ? true : false
});

// Custom Cursor - Only on desktop
if (window.innerWidth >= 769) {
  const cursor = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor-dot');

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    }, 50);
  });

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .tech-card, .stat-item, .logo, .back-btn');

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
    });
  });
}

// Modal functions
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalIcon = document.getElementById('modalIcon');
const modalBody = document.getElementById('modalBody');

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Close modal when clicking overlay
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

function showTechDetails(tech) {
  const details = {
    'React': {
      icon: 'fab fa-react',
      title: 'React.js',
      description: 'A powerful JavaScript library for building modern, interactive user interfaces.',
      features: [
        'Component-based architecture for reusability',
        'Virtual DOM for optimal performance',
        'Hooks for state and lifecycle management',
        'React Router for navigation',
        'Redux Toolkit for global state management',
        'Next.js for server-side rendering',
        'React Native for mobile development',
        'TypeScript support for type safety'
      ],
      useCases: 'Perfect for single-page applications, dashboards, e-commerce sites, and progressive web apps.',
      experience: '5+ years of production experience with enterprise-level React applications.'
    },
    'Node.js': {
      icon: 'fab fa-node-js',
      title: 'Node.js',
      description: 'JavaScript runtime built on Chrome\'s V8 engine for building fast, scalable network applications.',
      features: [
        'Non-blocking, event-driven architecture',
        'Express.js for RESTful APIs',
        'NestJS for enterprise applications',
        'WebSocket support for real-time apps',
        'Microservices architecture',
        'JWT authentication and authorization',
        'PM2 for process management',
        'Performance optimization techniques'
      ],
      useCases: 'Ideal for API development, real-time applications, microservices, and serverless functions.',
      experience: '6+ years building high-traffic Node.js applications serving millions of users.'
    },
    'Python': {
      icon: 'fab fa-python',
      title: 'Python',
      description: 'Versatile, high-level programming language for everything from web development to AI.',
      features: [
        'Django and FastAPI for web development',
        'TensorFlow and PyTorch for machine learning',
        'Pandas and NumPy for data analysis',
        'Scikit-learn for traditional ML algorithms',
        'Celery for async task processing',
        'SQLAlchemy ORM for database operations',
        'Pytest for comprehensive testing',
        'Type hints for better code quality'
      ],
      useCases: 'Excellent for AI/ML projects, data analysis, automation scripts, and backend services.',
      experience: '7+ years Python expertise with focus on AI, data science, and backend development.'
    },
    'AWS': {
      icon: 'fab fa-aws',
      title: 'AWS Cloud',
      description: 'Comprehensive cloud computing platform with over 200 fully-featured services.',
      features: [
        'EC2 for scalable computing capacity',
        'S3 for durable object storage',
        'Lambda for serverless computing',
        'RDS and DynamoDB for databases',
        'CloudFront for content delivery',
        'API Gateway for API management',
        'ECS and EKS for container orchestration',
        'CloudWatch for monitoring and logging'
      ],
      useCases: 'Perfect for scalable web applications, data processing, machine learning, and disaster recovery.',
      experience: 'AWS Certified Solutions Architect with extensive production deployment experience.'
    },
    'Docker': {
      icon: 'fab fa-docker',
      title: 'Docker',
      description: 'Platform for developing, shipping, and running applications in containers.',
      features: [
        'Containerization for consistent environments',
        'Docker Compose for multi-container apps',
        'Multi-stage builds for smaller images',
        'Docker Hub for image distribution',
        'Kubernetes integration for orchestration',
        'Docker Swarm for clustering',
        'Volume management for data persistence',
        'Security scanning and best practices'
      ],
      useCases: 'Essential for microservices, CI/CD pipelines, development environments, and production deployments.',
      experience: '5+ years containerizing applications and managing container infrastructure.'
    },
    'MongoDB': {
      icon: 'fas fa-database',
      title: 'MongoDB',
      description: 'Leading NoSQL database designed for modern application development.',
      features: [
        'Flexible document schema (BSON)',
        'Horizontal scaling with sharding',
        'Aggregation pipeline for complex queries',
        'MongoDB Atlas for cloud deployment',
        'Full-text search capabilities',
        'Change streams for real-time data',
        'ACID transactions support',
        'Geospatial queries and indexing'
      ],
      useCases: 'Great for content management, real-time analytics, IoT data, and mobile applications.',
      experience: '6+ years designing and optimizing MongoDB databases for high-scale applications.'
    }
  };
  
  const data = details[tech];
  if (data) {
    modalIcon.className = data.icon;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <p style="font-size: 1.1rem; margin-bottom: 20px;">${data.description}</p>
      <h3><i class="fas fa-cube"></i>Key Features</h3>
      <ul>
        ${data.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <h3><i class="fas fa-cube"></i>Use Cases</h3>
      <p>${data.useCases}</p>
      <h3><i class="fas fa-cube"></i>Our Experience</h3>
      <p>${data.experience}</p>
      <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1)); border-radius: 15px; text-align: center; border: 1px solid rgba(6, 182, 212, 0.2);">
        <p style="font-weight: 600; color: #06b6d4;"><i class="fas fa-cube" style="margin-right: 5px;"></i>Want to use ${tech} in your project?</p>
        <p>Contact us at <strong>hello@softcore.com</strong></p>
      </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function showStatDetails(stat) {
  const stats = {
    'Technologies': {
      icon: 'fas fa-code',
      title: '50+ Technologies',
      description: 'We master a wide range of modern technologies to deliver the best solutions for your needs.',
      details: [
        'Frontend: React, Vue, Angular, Svelte',
        'Backend: Node.js, Python, Java, Go, PHP',
        'Mobile: React Native, Flutter, Swift, Kotlin',
        'Database: MongoDB, PostgreSQL, MySQL, Redis',
        'Cloud: AWS, Azure, Google Cloud, DigitalOcean',
        'DevOps: Docker, Kubernetes, Jenkins, Terraform',
        'AI/ML: TensorFlow, PyTorch, Scikit-learn, OpenAI',
        'CMS: WordPress, Contentful, Strapi, Sanity'
      ],
      benefit: 'Our diverse tech stack allows us to choose the perfect tools for your specific requirements.'
    },
    'Projects': {
      icon: 'fas fa-rocket',
      title: '100+ Projects Delivered',
      description: 'We have successfully delivered over 100 projects across various industries.',
      details: [
        'E-commerce platforms processing millions in transactions',
        'Healthcare applications serving 500,000+ patients',
        'FinTech solutions managing billions in assets',
        'SaaS products with 100,000+ active users',
        'Enterprise systems for Fortune 500 companies',
        'Mobile apps with 1M+ downloads',
        'AI-powered analytics platforms',
        'Real-time collaboration tools'
      ],
      benefit: 'Every project has contributed to our growing expertise and refined development process.'
    },
    'Uptime': {
      icon: 'fas fa-check-circle',
      title: '99.9% Uptime Guarantee',
      description: 'Our infrastructure is designed for maximum reliability and availability.',
      details: [
        'Multi-region deployment strategy',
        'Automatic failover and redundancy',
        '24/7 monitoring and alerting',
        'Proactive performance optimization',
        'Regular security audits and updates',
        'DDoS protection and mitigation',
        'Automated backup and recovery',
        'Scalable architecture to handle traffic spikes'
      ],
      benefit: 'Your applications stay online and responsive, ensuring uninterrupted business operations.'
    },
    'Support': {
      icon: 'fas fa-headset',
      title: '24/7 Expert Support',
      description: 'Round-the-clock support from our team of experienced developers.',
      details: [
        'Dedicated support team available 24/7/365',
        'Average response time under 15 minutes',
        'Emergency hotline for critical issues',
        'Regular maintenance and health checks',
        'Comprehensive documentation and guides',
        'Proactive monitoring and alerts',
        'Monthly performance review meetings',
        'Priority support for enterprise clients'
      ],
      benefit: 'Peace of mind knowing that expert help is always just a call or message away.'
    }
  };
  
  const data = stats[stat];
  if (data) {
    modalIcon.className = data.icon;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <p style="font-size: 1.1rem; margin-bottom: 20px;">${data.description}</p>
      <h3><i class="fas fa-cube"></i>What This Includes</h3>
      <ul>
        ${data.details.map(d => `<li>${d}</li>`).join('')}
      </ul>
      <h3><i class="fas fa-cube"></i>Key Benefit</h3>
      <p>${data.benefit}</p>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

// Animate stats numbers - only on desktop
if (window.innerWidth >= 1024) {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    stat.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.2)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    stat.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
}

// Handle orientation change
window.addEventListener('orientationchange', function() {
  setTimeout(() => {
    if (modal.classList.contains('active')) {
      modal.scrollTop = 0;
    }
  }, 100);
});

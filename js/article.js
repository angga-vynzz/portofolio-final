
  AOS.init({ duration: 800, once: true });

  // === database artikel (konten tetap, tapi desain aqua) ===
  const articles = {
    'ai-future': {
      title: 'The Future of AI in Software Development',
      date: 'January 15, 2026',
      readTime: '5 min read',
      category: 'Artificial Intelligence',
      content: `
        <p>Artificial Intelligence is no longer a futuristic concept—it's here, and it's fundamentally reshaping how we approach software development. From automated code generation to intelligent debugging, AI tools are becoming indispensable members of development teams worldwide.</p>
        
        <h2>The Rise of AI-Powered Development Tools</h2>
        <p>GitHub Copilot, Amazon CodeWhisperer, and Tabnine are just the beginning. These tools leverage large language models trained on billions of lines of code to suggest completions, generate entire functions, and even explain complex algorithms. Studies show that developers using AI assistants complete tasks up to 55% faster than those coding manually.</p>
        
        <div class="highlight-box">
          <h3 style="color: white; margin-bottom: 15px;">📊 Key Statistics</h3>
          <ul style="color: rgba(255,255,255,0.95);">
            <li>92% of developers already use AI coding tools in some capacity</li>
            <li>Productivity gains of 30-50% reported across various studies</li>
            <li>AI-assisted code has 40% fewer bugs on average</li>
          </ul>
        </div>
        
        <h2>Beyond Code Completion</h2>
        <p>Modern AI in development extends far beyond simple autocomplete. We're seeing AI systems that can:</p>
        <ul>
          <li><strong>Automated Testing:</strong> Generate comprehensive test suites based on code analysis</li>
          <li><strong>Bug Detection & Fixing:</strong> Identify vulnerabilities and suggest patches automatically</li>
          <li><strong>Documentation Generation:</strong> Create and maintain accurate documentation in real-time</li>
          <li><strong>Code Review Assistance:</strong> Flag potential issues and suggest improvements before human review</li>
        </ul>
        
        <h2>The Human Element Remains Critical</h2>
        <p>Despite these advances, AI won't replace software developers. Instead, it's elevating the role—freeing engineers from repetitive tasks to focus on architecture, creative problem-solving, and strategic thinking. The most successful teams in 2026 are those that view AI as a collaborative partner rather than a replacement.</p>
        
        <h2>Challenges and Considerations</h2>
        <p>As we embrace AI in development, we must address important considerations:</p>
        <ul>
          <li><strong>Code Quality & Security:</strong> AI-generated code requires careful review</li>
          <li><strong>Licensing Issues:</strong> Understanding the origins of training data</li>
          <li><strong>Skill Evolution:</strong> Developers need new competencies in AI collaboration</li>
          <li><strong>Ethical Implementation:</strong> Ensuring AI tools are used responsibly</li>
        </ul>
        
        <h2>Looking Ahead: 2027 and Beyond</h2>
        <p>The next frontier includes AI systems that understand entire codebases, predict architectural bottlenecks, and even participate in sprint planning. At SoftCore, we're actively developing AI tools that integrate seamlessly with existing workflows while maintaining the highest standards of quality and security.</p>
        
        <p><strong>Ready to integrate AI into your development workflow? Contact our team to learn how SoftCore can help transform your development process.</strong></p>
      `
    },
    'cloud-migration': {
      title: 'Cloud Migration Strategies for Enterprise',
      date: 'January 10, 2026',
      readTime: '7 min read',
      category: 'Cloud Computing',
      content: `
        <p>Migrating enterprise systems to the cloud is one of the most significant technological shifts organizations undertake. A well-planned cloud migration can reduce costs, improve scalability, and enhance security—but a poorly executed one can lead to downtime, data loss, and budget overruns.</p>
        
        <h2>Understanding the 7 Rs of Migration</h2>
        <p>Before moving a single workload, enterprises must evaluate each application against the "7 Rs" framework:</p>
        <ul>
          <li><strong>Retire:</strong> Decommission unused applications</li>
          <li><strong>Retain:</strong> Keep certain workloads on-premises</li>
          <li><strong>Rehost (Lift & Shift):</strong> Move applications without modification</li>
          <li><strong>Replatform:</strong> Make minor optimizations for cloud</li>
          <li><strong>Repurchase:</strong> Switch to SaaS alternatives</li>
          <li><strong>Refactor:</strong> Redesign applications for cloud-native architecture</li>
          <li><strong>Relocate:</strong> Move entire environments between clouds</li>
        </ul>
        
        <div class="highlight-box">
          <h3 style="color: white; margin-bottom: 15px;">💡 Pro Tip</h3>
          <p style="color: rgba(255,255,255,0.95);">Start with a comprehensive application inventory and dependency mapping. You can't migrate what you don't fully understand.</p>
        </div>
        
        <h2>Phase 1: Assessment and Planning</h2>
        <p>The most critical phase happens before any data moves. Conduct thorough assessments including:</p>
        <ul><li>Total Cost of Ownership (TCO) analysis</li><li>Application dependency mapping</li><li>Compliance and regulatory requirements</li><li>Performance baseline establishment</li><li>Skills gap analysis for your team</li></ul>
        
        <h2>Phase 2: Building the Foundation</h2>
        <p>Your cloud environment needs a solid foundation:</p>
        <ul><li>Identity and Access Management (IAM) policies</li><li>Network architecture and connectivity</li><li>Security controls and monitoring</li><li>Cost management and governance frameworks</li><li>Disaster recovery and backup strategies</li></ul>
        
        <h2>Phase 3: Migration Execution</h2>
        <p>With proper planning in place, execution can proceed methodically:</p>
        <ul><li>Begin with low-risk, non-critical workloads</li><li>Use automation tools like AWS MGN, Azure Migrate, or Google Migrate</li><li>Maintain rollback capabilities throughout</li><li>Conduct thorough testing at each stage</li><li>Document lessons learned for subsequent migrations</li></ul>
        
        <h2>Phase 4: Optimization and Modernization</h2>
        <p>Migration is just the beginning. Once in the cloud, focus on:</p>
        <ul><li>Right-sizing resources based on actual usage</li><li>Implementing auto-scaling and reserved instances</li><li>Exploring cloud-native services (containers, serverless)</li><li>Continuous cost optimization</li><li>Security posture management</li></ul>
        
        <h2>Common Pitfalls to Avoid</h2>
        <ul><li>Underestimating data transfer costs</li><li>Neglecting to update operational processes</li><li>Insufficient training for IT staff</li><li>Failing to implement proper monitoring</li><li>Lack of clear success metrics</li></ul>
        
        <h2>Conclusion</h2>
        <p>A successful cloud migration requires meticulous planning, the right expertise, and a commitment to continuous improvement. SoftCore has helped hundreds of enterprises navigate their cloud journey—from initial assessment through optimization.</p>
        <p><strong>Ready to start your cloud migration? Schedule a consultation with our cloud architects today.</strong></p>
      `
    },
    'web-security': {
      title: 'Web Security Best Practices 2026',
      date: 'January 5, 2026',
      readTime: '6 min read',
      category: 'Security',
      content: `
        <p>As cyber threats become increasingly sophisticated, web security has never been more critical. In 2026, the average cost of a data breach exceeds $5 million, making robust security practices essential for businesses of all sizes.</p>
        
        <h2>Essential Security Headers</h2>
        <ul><li><strong>Content-Security-Policy (CSP):</strong> Prevent XSS attacks</li><li><strong>Strict-Transport-Security (HSTS):</strong> Enforce HTTPS</li><li><strong>X-Frame-Options:</strong> Prevent clickjacking</li><li><strong>X-Content-Type-Options:</strong> Block MIME sniffing</li><li><strong>Referrer-Policy:</strong> Control information leakage</li></ul>
        
        <div class="highlight-box"><h3 style="color:white">🔒 Quick Win</h3><p style="color:rgba(255,255,255,0.95)">Implementing proper security headers can prevent up to 70% of common web vulnerabilities.</p></div>
        
        <h2>Authentication and Authorization</h2>
        <ul><li>Multi-Factor Authentication (MFA) for all accounts</li><li>WebAuthn and passkeys as primary methods</li><li>Secure, HttpOnly cookies for sessions</li><li>Rate limiting & strong password policies</li><li>OAuth 2.1 and OpenID Connect</li></ul>
        
        <h2>API Security Fundamentals</h2>
        <ul><li>OAuth 2.1 / JWT with short expiration</li><li>Rate limiting and input validation</li><li>Proper CORS policies</li><li>API gateways for centralized security</li><li>Regular testing with OWASP ZAP</li></ul>
        
        <h2>Data Protection Strategies</h2>
        <ul><li>AES-256 encryption for sensitive data</li><li>TLS 1.3 exclusively</li><li>Key management with rotation</li><li>Hash passwords with bcrypt/Argon2</li><li>Data minimization</li></ul>
        
        <h2>Supply Chain Security</h2>
        <ul><li>Vulnerability scanning (Snyk, Dependabot)</li><li>Lock files & integrity verification</li><li>SBOM tracking</li><li>Pin dependency versions</li></ul>
        
        <h2>Monitoring and Incident Response</h2>
        <ul><li>Centralized logging & real-time alerts</li><li>Incident response playbooks</li><li>Regular audits and penetration testing</li><li>Bug bounty programs</li></ul>
        <p><strong>Need help securing your web applications? SoftCore's security experts are ready.</strong></p>
      `
    }
  };

  const defaultArticle = (title) => ({
    title: title,
    date: 'December 2025',
    readTime: '6 min read',
    category: 'Technology',
    content: `
      <p>This is a placeholder for "${title}". In production, you'd see rich insights, examples, and best practices from our team.</p>
      <h2>Introduction</h2><p>Aqua-inspired narrative ... Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <div class="highlight-box"><h3 style="color:white">📌 Key Takeaway</h3><p style="color:rgba(255,255,255,0.95)">Insightful highlight would appear here.</p></div>
      <h2>Implementation</h2><p>Perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
      <h2>Conclusion</h2><p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</p>
      <p><strong>Contact SoftCore to discuss your specific needs.</strong></p>
    `
  });

  function getArticleId() {
    return new URLSearchParams(window.location.search).get('id');
  }

  function renderArticle() {
    const articleId = getArticleId();
    const container = document.getElementById('articleContainer');
    const titleMap = {
      'cloud-migration': 'Cloud Migration Strategies for Enterprise',
      'web-security': 'Web Security Best Practices 2026',
      'mobile-dev': 'Cross-Platform Mobile Development Guide',
      'devops-tools': 'DevOps Automation Tools Comparison',
      'ux-design': 'UX Design Principles for Better Engagement'
    };

    let articleData;
    if (articleId && articles[articleId]) articleData = articles[articleId];
    else if (articleId && titleMap[articleId]) articleData = defaultArticle(titleMap[articleId]);
    else if (articleId) articleData = defaultArticle('Article');
    else {
      container.innerHTML = `<div class="not-found"><i class="fas fa-water" style="font-size:4rem;color:#5faeb6;margin-bottom:20px;"></i><h2 style="font-size:2rem;">Article Not Found</h2><p style="color:#3e7a84;">The tide carried it away...</p><a href="blog.html" class="back-btn" style="display:inline-block; margin-top:20px;">Browse Articles</a></div>`;
      return;
    }

    document.title = `${articleData.title} | SoftCore · aqua`;

    container.innerHTML = `
      <article>
        <header class="article-header">
          <span class="article-category">${articleData.category}</span>
          <h1 class="article-title">${articleData.title}</h1>
          <div class="article-meta">
            <span><i class="far fa-calendar"></i>${articleData.date}</span>
            <span><i class="far fa-clock"></i>${articleData.readTime}</span>
            <span><i class="far fa-user-circle"></i>SoftCore Team</span>
          </div>
        </header>
        <div class="article-content">${articleData.content}</div>
        <div class="share-section">
          <h3>🌊 Share the tide</h3>
          <div class="share-buttons">
            <a href="#" class="share-btn" onclick="shareArticle('twitter')"><i class="fab fa-twitter"></i></a>
            <a href="#" class="share-btn" onclick="shareArticle('linkedin')"><i class="fab fa-linkedin-in"></i></a>
            <a href="#" class="share-btn" onclick="shareArticle('facebook')"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="share-btn" onclick="copyLink()"><i class="fas fa-link"></i></a>
          </div>
        </div>
      </article>
    `;
  }

  window.shareArticle = function(platform) {
    const url = window.location.href;
    const title = document.querySelector('.article-title')?.textContent || 'SoftCore article';
    let shareUrl;
    if (platform === 'twitter') shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    else if (platform === 'linkedin') shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    else if (platform === 'facebook') shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  window.copyLink = function() {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      alert('📋 Link copied — share the aqua wave!');
    }).catch(() => prompt('Copy this link:', window.location.href));
  };

  renderArticle();

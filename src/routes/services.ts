import { Html } from 'hono/html'

export function servicesPage(): Html {
  return html`
  <section class="page-header">
    <div class="container">
      <h1>Our Services</h1>
      <p>Comprehensive cyber security solutions for every aspect of your business</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Cyber Security Consulting</h2>
      <p class="section-subtitle">Strategic guidance to protect your business from cyber threats</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#128269;</div>
          <h3>Risk Assessments</h3>
          <p>Comprehensive evaluation of your security posture, identifying vulnerabilities and providing actionable remediation plans tailored to your business.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128203;</div>
          <h3>Compliance Audits</h3>
          <p>Ensure your business meets Australian Privacy Principles, Essential Eight, ISO 27001, and other regulatory requirements.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128200;</div>
          <h3>Security Strategy</h3>
          <p>Develop a multi-year security roadmap aligned with your business goals, budget, and risk appetite.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128272;</div>
          <h3>Penetration Testing</h3>
          <p>Simulated attacks on your systems to identify weaknesses before malicious actors exploit them.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#127891;</div>
          <h3>Staff Training</h3>
          <p>Phishing simulations and security awareness programs to turn your employees into your first line of defence.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#9888;</div>
          <h3>Incident Response Planning</h3>
          <p>Develop and test incident response plans so your team knows exactly what to do when a breach occurs.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container">
      <h2>Managed Security Services</h2>
      <p class="section-subtitle">24/7 protection so you can focus on running your business</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#128065;</div>
          <h3>24/7 Monitoring</h3>
          <p>Continuous monitoring of your network, endpoints, and cloud environments for suspicious activity and threats.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128737;</div>
          <h3>Threat Detection & Response</h3>
          <p>Advanced threat hunting and rapid incident response to minimise damage and recovery time.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128190;</div>
          <h3>Backup & Recovery</h3>
          <p>Automated backup solutions with tested recovery procedures to ensure business continuity.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128274;</div>
          <h3>Endpoint Protection</h3>
          <p>Enterprise-grade antivirus, EDR, and device management across all your endpoints.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#127760;</div>
          <h3>Network Security</h3>
          <p>Firewall management, intrusion detection/prevention, and network segmentation.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#9729;</div>
          <h3>Cloud Security</h3>
          <p>Secure your Microsoft 365, AWS, and other cloud environments with best-practice configurations.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Software Reselling</h2>
      <p class="section-subtitle">Authorised partner for leading security and productivity platforms</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#9729;</div>
          <h3>Microsoft 365</h3>
          <p>Licensing, deployment, and management of Microsoft 365 business and enterprise plans with security best practices.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128737;</div>
          <h3>CrowdStrike</h3>
          <p>Next-generation endpoint protection with threat intelligence and managed detection and response capabilities.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128274;</div>
          <h3>Security Platforms</h3>
          <p>Access to a curated selection of best-in-class security tools, deployed and managed by our team.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <h2>Not Sure Which Service You Need?</h2>
      <p style="margin-bottom: 2rem; opacity: 0.9;">Book a free consultation and we'll recommend the right solution for your business.</p>
      <a href="/contact" class="btn">Book a Free Consultation</a>
    </div>
  </section>
  `
}

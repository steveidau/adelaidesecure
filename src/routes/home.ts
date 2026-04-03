import { Html } from 'hono/html'

export function homePage(): Html {
  return html`
  <section class="hero">
    <div class="container">
      <h1>Protect Your Business with <span>Adelaide's Leading</span> Cyber Security Experts</h1>
      <p>We safeguard Adelaide businesses from cyber threats with enterprise-grade security solutions, expert consulting, and 24/7 managed protection.</p>
      <div>
        <a href="/contact" class="btn">Get a Free Security Assessment</a>
        <a href="/services" class="btn btn-outline">Our Services</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="trust-bar">
        <div class="trust-item">
          <div class="number">500+</div>
          <div class="label">Businesses Protected</div>
        </div>
        <div class="trust-item">
          <div class="number">10+</div>
          <div class="label">Years Experience</div>
        </div>
        <div class="trust-item">
          <div class="number">99.9%</div>
          <div class="label">Uptime Guarantee</div>
        </div>
        <div class="trust-item">
          <div class="number">24/7</div>
          <div class="label">Monitoring & Support</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container">
      <h2>Our Core Services</h2>
      <p class="section-subtitle">Comprehensive cyber security solutions tailored for Adelaide businesses of all sizes.</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#128274;</div>
          <h3>Cyber Security Consulting</h3>
          <p>Expert risk assessments, compliance audits, and strategic security roadmaps to protect your business from evolving threats.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128737;</div>
          <h3>Managed Security Services</h3>
          <p>24/7 monitoring, threat detection, and incident response. Let us watch your back while you focus on growing your business.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128187;</div>
          <h3>Software Solutions</h3>
          <p>Authorised reseller of Microsoft 365, CrowdStrike, and leading security platforms. We deploy and manage the tools you need.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Why Adelaide Businesses Choose Us</h2>
      <p class="section-subtitle">Local expertise with enterprise-grade capabilities.</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#127758;</div>
          <h3>Adelaide-Based Team</h3>
          <p>Our team lives and works in Adelaide. We understand local business needs and are always just a phone call away.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#9989;</div>
          <h3>Certified Experts</h3>
          <p>CISSP, CISM, and CEH certified professionals with decades of combined experience in enterprise security.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128640;</div>
          <h3>Rapid Response</h3>
          <p>Average response time under 15 minutes for critical incidents. We're here when you need us most.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <h2>Ready to Secure Your Business?</h2>
      <p style="margin-bottom: 2rem; opacity: 0.9;">Get a free security assessment and discover your vulnerabilities before attackers do.</p>
      <a href="/contact" class="btn">Contact Us Today</a>
    </div>
  </section>
  `
}

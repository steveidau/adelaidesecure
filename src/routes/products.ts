import { Html } from 'hono/html'

export function productsPage(): Html {
  return html`
  <section class="page-header">
    <div class="container">
      <h1>Software Products</h1>
      <p>Authorised reseller of leading security and productivity platforms</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Microsoft Solutions</h2>
      <p class="section-subtitle">Gold Microsoft Partner - Licensing, deployment, and management</p>
      <div class="card-grid">
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Most Popular</span>
            <h3>Microsoft 365 Business Premium</h3>
            <p>Complete productivity and security suite including Office apps, Exchange, Teams, and advanced threat protection.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Enterprise</span>
            <h3>Microsoft 365 E3/E5</h3>
            <p>Enterprise-grade productivity with advanced compliance, eDiscovery, and security features for larger organisations.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Security</span>
            <h3>Microsoft Defender for Business</h3>
            <p>Enterprise-grade endpoint protection designed for small to medium businesses. Included in Business Premium.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Cloud</span>
            <h3>Azure Security Services</h3>
            <p>Azure Sentinel, Key Vault, and cloud security posture management for businesses running workloads in Azure.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container">
      <h2>Endpoint Protection</h2>
      <p class="section-subtitle">Best-in-class endpoint detection and response</p>
      <div class="card-grid">
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Recommended</span>
            <h3>CrowdStrike Falcon</h3>
            <p>Cloud-native endpoint protection with AI-powered threat detection, 24/7 managed hunting, and rapid incident response.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Protection</span>
            <h3>Webroot Business Endpoint</h3>
            <p>Lightweight, cloud-managed endpoint protection ideal for businesses with limited IT resources.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Email</span>
            <h3>Proofpoint Email Security</h3>
            <p>Advanced email threat protection against phishing, ransomware, and business email compromise attacks.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Backup</span>
            <h3>Veeam Backup & Recovery</h3>
            <p>Enterprise backup solution with ransomware protection, instant recovery, and cloud integration.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Network & Infrastructure</h2>
      <p class="section-subtitle">Secure your network infrastructure with enterprise tools</p>
      <div class="card-grid">
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Firewall</span>
            <h3>Fortinet FortiGate</h3>
            <p>Next-generation firewalls with integrated security fabric, SD-WAN, and zero-trust network access.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">DNS</span>
            <h3>Cloudflare for Teams</h3>
            <p>Secure web gateway, zero trust network access, and DNS filtering to protect users anywhere.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
        <div class="product-card">
          <div class="content">
            <span class="product-badge">Identity</span>
            <h3>Duo Security (Cisco)</h3>
            <p>Multi-factor authentication and zero trust access for all your applications and systems.</p>
            <a href="/contact" class="btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get a Quote</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <h2>Need Help Choosing the Right Products?</h2>
      <p style="margin-bottom: 2rem; opacity: 0.9;">Our team will assess your needs and recommend the best solutions for your business and budget.</p>
      <a href="/contact" class="btn">Get Expert Advice</a>
    </div>
  </section>
  `
}

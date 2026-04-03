import { Html } from 'hono/html'

export function aboutPage(): Html {
  return html`
  <section class="page-header">
    <div class="container">
      <h1>About AdelaideSecure</h1>
      <p>Adelaide's trusted cyber security partner since 2015</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div style="max-width: 800px; margin: 0 auto;">
        <h2 style="text-align: left;">Our Story</h2>
        <p style="color: var(--gray); font-size: 1.125rem; margin-bottom: 1.5rem;">
          AdelaideSecure was founded in 2015 with a simple mission: to give Adelaide businesses the same level of cyber security protection that large enterprises enjoy, without the enterprise price tag.
        </p>
        <p style="color: var(--gray); font-size: 1.125rem; margin-bottom: 1.5rem;">
          What started as a two-person consulting operation has grown into Adelaide's most trusted cyber security company, protecting over 500 businesses across South Australia. Our team of certified security professionals brings decades of combined experience from defence, finance, and technology sectors.
        </p>
        <p style="color: var(--gray); font-size: 1.125rem; margin-bottom: 1.5rem;">
          We believe that every Adelaide business, from the local cafe to the mid-sized manufacturer, deserves robust cyber security. That's why we offer flexible, scalable solutions that grow with your business.
        </p>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container">
      <h2>Our Values</h2>
      <p class="section-subtitle">The principles that guide everything we do</p>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">&#129309;</div>
          <h3>Trust First</h3>
          <p>We build lasting relationships through transparency, honesty, and delivering on our promises every single time.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#127942;</div>
          <h3>Excellence</h3>
          <p>We hold ourselves to the highest standards, continuously improving our skills and staying ahead of emerging threats.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#127758;</div>
          <h3>Local Focus</h3>
          <p>We're proud Adelaide locals. Our community's success is our success, and we invest in making it stronger and safer.</p>
        </div>
        <div class="card">
          <div class="card-icon">&#128161;</div>
          <h3>Innovation</h3>
          <p>We embrace new technologies and approaches to stay ahead of increasingly sophisticated cyber threats.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Meet Our Team</h2>
      <p class="section-subtitle">Certified professionals dedicated to protecting your business</p>
      <div class="team-grid">
        <div class="team-card card">
          <div class="team-avatar">&#128104;</div>
          <h3>Sarah Mitchell</h3>
          <div class="role">Chief Executive Officer</div>
          <p style="color: var(--gray); font-size: 0.875rem;">CISSP, CISM. 15+ years in cyber security leadership. Former defence sector security architect.</p>
        </div>
        <div class="team-card card">
          <div class="team-avatar">&#128105;</div>
          <h3>James Chen</h3>
          <div class="role">Chief Technology Officer</div>
          <p style="color: var(--gray); font-size: 0.875rem;">CEH, OSCP. Penetration testing expert with a background in financial services security.</p>
        </div>
        <div class="team-card card">
          <div class="team-avatar">&#128104;</div>
          <h3>Emma Thompson</h3>
          <div class="role">Head of Managed Services</div>
          <p style="color: var(--gray); font-size: 0.875rem;">ITIL, AWS Security. Leads our 24/7 SOC team ensuring round-the-clock protection.</p>
        </div>
        <div class="team-card card">
          <div class="team-avatar">&#128105;</div>
          <h3>David Nguyen</h3>
          <div class="role">Senior Security Consultant</div>
          <p style="color: var(--gray); font-size: 0.875rem;">CISSP, ISO 27001 LA. Specialises in compliance and risk management for mid-market businesses.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container">
      <h2>Certifications & Partnerships</h2>
      <div class="trust-bar">
        <div class="trust-item">
          <div class="number" style="font-size: 1.5rem;">Microsoft</div>
          <div class="label">Gold Partner</div>
        </div>
        <div class="trust-item">
          <div class="number" style="font-size: 1.5rem;">CrowdStrike</div>
          <div class="label">Authorised Reseller</div>
        </div>
        <div class="trust-item">
          <div class="number" style="font-size: 1.5rem;">ISO 27001</div>
          <div class="label">Certified</div>
        </div>
        <div class="trust-item">
          <div class="number" style="font-size: 1.5rem;">Essential 8</div>
          <div class="label">Assessment Partner</div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <h2>Work With Adelaide's Best</h2>
      <p style="margin-bottom: 2rem; opacity: 0.9;">Join the 500+ Adelaide businesses that trust us with their cyber security.</p>
      <a href="/contact" class="btn">Get Started Today</a>
    </div>
  </section>
  `
}

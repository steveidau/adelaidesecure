import { Html } from 'hono/html'

export function contactPage(): Html {
  return html`
  <section class="page-header">
    <div class="container">
      <h1>Contact Us</h1>
      <p>Get in touch for a free security consultation</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem;">
        <div>
          <h2 style="text-align: left; font-size: 1.75rem; margin-bottom: 1.5rem;">Send Us a Message</h2>
          <form class="contact-form" action="/api/contact" method="POST">
            <div class="form-group">
              <label for="name">Full Name *</label>
              <input type="text" id="name" name="name" required placeholder="John Smith">
            </div>
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input type="email" id="email" name="email" required placeholder="john@company.com.au">
            </div>
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="(08) 8123 4567">
            </div>
            <div class="form-group">
              <label for="company">Company Name</label>
              <input type="text" id="company" name="company" placeholder="Your Company Pty Ltd">
            </div>
            <div class="form-group">
              <label for="service">Service Interested In</label>
              <select id="service" name="service">
                <option value="">Select a service...</option>
                <option value="consulting">Cyber Security Consulting</option>
                <option value="managed">Managed Security Services</option>
                <option value="software">Software Solutions</option>
                <option value="assessment">Free Security Assessment</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label for="message">Message *</label>
              <textarea id="message" name="message" required placeholder="Tell us about your security needs..."></textarea>
            </div>
            <button type="submit" class="btn" style="width: 100%;">Send Message</button>
          </form>
        </div>
        <div>
          <h2 style="text-align: left; font-size: 1.75rem; margin-bottom: 1.5rem;">Get in Touch</h2>
          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: var(--dark); margin-bottom: 0.5rem;">Office Address</h3>
            <p style="color: var(--gray);">Level 12, 123 King William Street<br>Adelaide SA 5000<br>Australia</p>
          </div>
          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: var(--dark); margin-bottom: 0.5rem;">Phone</h3>
            <p style="color: var(--gray);">(08) 8123 4567</p>
            <p style="color: var(--gray); font-size: 0.875rem;">Mon-Fri: 8:00am - 6:00pm ACST</p>
            <p style="color: var(--primary); font-size: 0.875rem;">24/7 Emergency: (08) 8123 4568</p>
          </div>
          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: var(--dark); margin-bottom: 0.5rem;">Email</h3>
            <p style="color: var(--gray);">info@adelaidesecure.com.au</p>
            <p style="color: var(--gray);">support@adelaidesecure.com.au</p>
          </div>
          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: var(--dark); margin-bottom: 0.5rem;">Emergency Response</h3>
            <p style="color: var(--gray);">If you're experiencing a cyber security incident right now, call our 24/7 emergency line immediately.</p>
            <a href="tel:0881234568" class="btn" style="margin-top: 1rem;">Call Emergency Line</a>
          </div>
          <div style="background: #f0f9ff; border-radius: 12px; padding: 1.5rem; border: 1px solid #bae6fd;">
            <h3 style="font-size: 1rem; font-weight: 600; color: var(--dark); margin-bottom: 0.5rem;">Free Security Assessment</h3>
            <p style="color: var(--gray); font-size: 0.875rem;">Not sure where to start? We offer a complimentary initial security assessment for all Adelaide businesses. No obligation, just valuable insights.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container" style="text-align: center;">
      <h2>Our Location</h2>
      <p class="section-subtitle">Conveniently located in the heart of Adelaide CBD</p>
      <div style="background: var(--light-gray); border-radius: 12px; height: 300px; display: flex; align-items: center; justify-content: center; color: var(--gray);">
        <p>Interactive map - King William Street, Adelaide SA 5000</p>
      </div>
    </div>
  </section>
  `
}

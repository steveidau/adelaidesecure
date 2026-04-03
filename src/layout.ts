import { Html } from 'hono/html'

export function layout(title: string, body: Html) {
  return html`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | AdelaideSecure - Adelaide's Trusted Cyber Security Experts</title>
  <meta name="description" content="AdelaideSecure provides expert cyber security consulting, managed services, and software solutions for Adelaide businesses. Protect your business today.">
  <link rel="stylesheet" href="/css/style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
</head>
<body>
  <nav class="nav">
    <div class="nav-container">
      <a href="/" class="logo">Adelaide<span>Secure</span></a>
      <ul class="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </div>
  </nav>
  ${body}
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>Adelaide<span style="color: var(--primary)">Secure</span></h4>
          <p style="color: var(--gray);">Adelaide's leading cyber security company, protecting local businesses since 2015.</p>
        </div>
        <div>
          <h4>Services</h4>
          <a href="/services">Cyber Security Consulting</a>
          <a href="/services">Managed Services</a>
          <a href="/services">Software Reselling</a>
          <a href="/services">Incident Response</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/about">About Us</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
          <a href="/products">Products</a>
        </div>
        <div>
          <h4>Contact</h4>
          <p style="color: var(--gray); margin-bottom: 0.5rem;">Level 12, 123 King William Street</p>
          <p style="color: var(--gray); margin-bottom: 0.5rem;">Adelaide SA 5000</p>
          <p style="color: var(--gray); margin-bottom: 0.5rem;">Phone: (08) 8123 4567</p>
          <p style="color: var(--gray);">Email: info@adelaidesecure.com.au</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 AdelaideSecure. All rights reserved. | ABN: 12 345 678 901</p>
      </div>
    </div>
  </footer>
</body>
</html>`
}

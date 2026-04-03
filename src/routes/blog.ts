import { Html } from 'hono/html'

export function blogPage(): Html {
  return html`
  <section class="page-header">
    <div class="container">
      <h1>Cyber Security Blog</h1>
      <p>Insights, tips, and news from Adelaide's security experts</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="card-grid">
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">March 28, 2026</div>
            <h3><a href="/blog/essential-eight-compliance-guide">The Essential Eight: A Practical Guide for Adelaide Businesses</a></h3>
            <p>Understanding the Australian Signals Directorate's Essential Eight mitigation strategies and how to implement them in your organisation without breaking the bank.</p>
            <a href="/blog/essential-eight-compliance-guide" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">March 21, 2026</div>
            <h3><a href="/blog/ransomware-trends-2026">Ransomware Trends in 2026: What Adelaide Businesses Need to Know</a></h3>
            <p>The ransomware landscape continues to evolve. We break down the latest tactics, target sectors, and practical steps to protect your business.</p>
            <a href="/blog/ransomware-trends-2026" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">March 14, 2026</div>
            <h3><a href="/blog/microsoft-365-security-mistakes">5 Critical Microsoft 365 Security Mistakes We See Every Week</a></h3>
            <p>Most M365 breaches happen because of simple misconfigurations. Here are the top five we find during security assessments and how to fix them.</p>
            <a href="/blog/microsoft-365-security-mistakes" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">March 7, 2026</div>
            <h3><a href="/blog/phishing-awareness-training">Why Phishing Training Isn't Enough (And What to Do Instead)</a></h3>
            <p>Annual phishing simulations are a start, but they're not enough. Here's our framework for building a genuine security-aware culture.</p>
            <a href="/blog/phishing-awareness-training" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">February 28, 2026</div>
            <h3><a href="/blog/small-business-cyber-insurance">Cyber Insurance for Small Business: What You Actually Need</a></h3>
            <p>Cyber insurance is becoming essential, but policies vary wildly. We explain what coverage matters and what insurers actually require from you.</p>
            <a href="/blog/small-business-cyber-insurance" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
        <div class="blog-card">
          <div style="padding: 1.5rem;">
            <div class="date">February 21, 2026</div>
            <h3><a href="/blog/remote-work-security-checklist">Remote Work Security Checklist for Adelaide Employers</a></h3>
            <p>With more Adelaide businesses embracing hybrid work, here's our essential checklist to keep your remote workforce secure.</p>
            <a href="/blog/remote-work-security-checklist" style="color: var(--primary); font-weight: 500; text-decoration: none;">Read More &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-gray">
    <div class="container" style="text-align: center;">
      <h2>Stay Updated</h2>
      <p class="section-subtitle">Subscribe to our newsletter for the latest cyber security insights and Adelaide business tips.</p>
      <form style="max-width: 500px; margin: 0 auto; display: flex; gap: 1rem;">
        <input type="email" placeholder="Enter your email" style="flex: 1; padding: 0.75rem 1rem; border: 1px solid var(--light-gray); border-radius: 8px; font-size: 1rem;">
        <button type="submit" class="btn">Subscribe</button>
      </form>
    </div>
  </section>
  `
}

import { Hono } from 'hono'
import { html } from 'hono/html'
import { layout } from './layout'
import { homePage } from './routes/home'
import { servicesPage } from './routes/services'
import { aboutPage } from './routes/about'
import { contactPage } from './routes/contact'
import { productsPage } from './routes/products'
import { blogPage } from './routes/blog'

const app = new Hono()

app.get('/', (c) => {
  return c.html(layout('Home', homePage()))
})

app.get('/services', (c) => {
  return c.html(layout('Services', servicesPage()))
})

app.get('/about', (c) => {
  return c.html(layout('About Us', aboutPage()))
})

app.get('/contact', (c) => {
  return c.html(layout('Contact', contactPage()))
})

app.get('/products', (c) => {
  return c.html(layout('Products', productsPage()))
})

app.get('/blog', (c) => {
  return c.html(layout('Blog', blogPage()))
})

app.get('/css/style.css', (c) => {
  return c.text(`
/* Tailwind-inspired CSS */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --primary: #0ea5e9; --primary-dark: #0284c7; --dark: #0f172a; --darker: #020617; --gray: #64748b; --light-gray: #e2e8f0; --white: #ffffff; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #334155; background: var(--white); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }

/* Navigation */
.nav { background: var(--darker); padding: 1rem 0; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 10px rgba(0,0,0,0.3); }
.nav-container { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
.logo { color: var(--white); font-size: 1.5rem; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; }
.logo span { color: var(--primary); }
.nav-links { display: flex; gap: 2rem; list-style: none; }
.nav-links a { color: var(--light-gray); text-decoration: none; font-weight: 500; transition: color 0.2s; }
.nav-links a:hover { color: var(--primary); }

/* Hero */
.hero { background: linear-gradient(135deg, var(--darker) 0%, #1e3a5f 100%); color: var(--white); padding: 6rem 0; text-align: center; }
.hero h1 { font-size: 3.5rem; font-weight: 800; margin-bottom: 1rem; line-height: 1.2; }
.hero h1 span { color: var(--primary); }
.hero p { font-size: 1.25rem; color: var(--light-gray); max-width: 600px; margin: 0 auto 2rem; }
.btn { display: inline-block; padding: 1rem 2rem; background: var(--primary); color: var(--white); text-decoration: none; border-radius: 8px; font-weight: 600; transition: background 0.2s, transform 0.2s; border: none; cursor: pointer; font-size: 1rem; }
.btn:hover { background: var(--primary-dark); transform: translateY(-2px); }
.btn-outline { background: transparent; border: 2px solid var(--primary); margin-left: 1rem; }
.btn-outline:hover { background: var(--primary); }

/* Sections */
.section { padding: 5rem 0; }
.section-gray { background: #f8fafc; }
.section h2 { text-align: center; font-size: 2.5rem; font-weight: 700; color: var(--dark); margin-bottom: 1rem; }
.section-subtitle { text-align: center; color: var(--gray); font-size: 1.125rem; max-width: 600px; margin: 0 auto 3rem; }

/* Cards */
.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
.card { background: var(--white); border-radius: 12px; padding: 2rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.2s, box-shadow 0.2s; border: 1px solid var(--light-gray); }
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }
.card-icon { width: 60px; height: 60px; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; font-size: 1.5rem; color: var(--white); }
.card h3 { font-size: 1.25rem; font-weight: 600; color: var(--dark); margin-bottom: 0.75rem; }
.card p { color: var(--gray); }

/* Trust */
.trust-bar { display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap; padding: 3rem 0; }
.trust-item { text-align: center; }
.trust-item .number { font-size: 2.5rem; font-weight: 800; color: var(--primary); }
.trust-item .label { color: var(--gray); font-size: 0.875rem; }

/* Footer */
.footer { background: var(--darker); color: var(--light-gray); padding: 4rem 0 2rem; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; margin-bottom: 3rem; }
.footer h4 { color: var(--white); margin-bottom: 1rem; font-size: 1.125rem; }
.footer a { color: var(--light-gray); text-decoration: none; display: block; margin-bottom: 0.5rem; transition: color 0.2s; }
.footer a:hover { color: var(--primary); }
.footer-bottom { text-align: center; padding-top: 2rem; border-top: 1px solid #1e293b; color: var(--gray); }

/* Page header */
.page-header { background: linear-gradient(135deg, var(--darker) 0%, #1e3a5f 100%); color: var(--white); padding: 4rem 0; text-align: center; }
.page-header h1 { font-size: 2.5rem; font-weight: 700; margin-bottom: 0.5rem; }
.page-header p { color: var(--light-gray); font-size: 1.125rem; }

/* Contact form */
.contact-form { max-width: 600px; margin: 0 auto; }
.form-group { margin-bottom: 1.5rem; }
.form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--dark); }
.form-group input, .form-group textarea, .form-group select { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--light-gray); border-radius: 8px; font-size: 1rem; transition: border-color 0.2s; }
.form-group input:focus, .form-group textarea:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(14,165,233,0.1); }
.form-group textarea { min-height: 150px; resize: vertical; }

/* Product cards */
.product-card { background: var(--white); border-radius: 12px; overflow: hidden; border: 1px solid var(--light-gray); transition: transform 0.2s; }
.product-card:hover { transform: translateY(-4px); }
.product-badge { background: var(--primary); color: var(--white); padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 600; border-radius: 4px; display: inline-block; margin-bottom: 0.5rem; }
.product-card .content { padding: 1.5rem; }
.product-card h3 { font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem; color: var(--dark); }
.product-card p { color: var(--gray); font-size: 0.875rem; margin-bottom: 1rem; }

/* Blog */
.blog-card { background: var(--white); border-radius: 12px; overflow: hidden; border: 1px solid var(--light-gray); }
.blog-card .date { color: var(--gray); font-size: 0.875rem; margin-bottom: 0.5rem; }
.blog-card h3 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--dark); }
.blog-card h3 a { color: inherit; text-decoration: none; }
.blog-card h3 a:hover { color: var(--primary); }
.blog-card p { color: var(--gray); }

/* Team */
.team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }
.team-card { text-align: center; padding: 2rem; }
.team-avatar { width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; color: var(--white); }
.team-card h3 { font-size: 1.25rem; font-weight: 600; color: var(--dark); margin-bottom: 0.25rem; }
.team-card .role { color: var(--primary); font-weight: 500; margin-bottom: 0.75rem; }

/* CTA */
.cta { background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: var(--white); text-align: center; padding: 4rem 0; }
.cta h2 { font-size: 2rem; font-weight: 700; margin-bottom: 1rem; }
.cta .btn { background: var(--white); color: var(--primary); }
.cta .btn:hover { background: var(--light-gray); }

/* Responsive */
@media (max-width: 768px) {
  .hero h1 { font-size: 2.5rem; }
  .nav-links { gap: 1rem; }
  .trust-bar { gap: 2rem; }
}
  `, {
    headers: { 'Content-Type': 'text/css' }
  })
})

export default app

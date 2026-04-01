export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(INDEX_HTML, {
        headers: { "content-type": "text/html" }
      });
    }
    
    return new Response("Not Found", { status: 404 });
  }
};

const INDEX_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Premium Hat Wholesale | Direct from Manufacturer</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --primary: #1a1a1a; --accent: #c9a962; --light: #f8f8f8; --dark: #2d2d2d; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: var(--primary); }
        header { background: white; padding: 1rem 5%; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: fixed; width: 100%; top: 0; z-index: 100; }
        .logo { font-size: 1.5rem; font-weight: bold; }
        .logo span { color: var(--accent); }
        nav a { text-decoration: none; color: var(--primary); margin-left: 2rem; font-weight: 500; transition: color 0.3s; }
        nav a:hover { color: var(--accent); }
        .hero { background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=1200'); background-size: cover; background-position: center; height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; color: white; padding: 0 5%; }
        .hero h1 { font-size: 3rem; margin-bottom: 1rem; }
        .hero p { font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.9; }
        .btn { display: inline-block; background: var(--accent); color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 4px; font-weight: bold; transition: transform 0.3s, background 0.3s; }
        .btn:hover { transform: translateY(-2px); background: #b8954f; }
        .categories { padding: 5rem 5%; background: var(--light); }
        .section-title { text-align: center; margin-bottom: 3rem; }
        .section-title h2 { font-size: 2rem; margin-bottom: 0.5rem; }
        .section-title p { color: #666; }
        .category-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }
        .category-card { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .category-card:hover { transform: translateY(-5px); }
        .category-card img { width: 100%; height: 200px; object-fit: cover; }
        .category-card h3 { padding: 1rem; font-size: 1.2rem; }
        .category-card p { padding: 0 1rem 1rem; color: #666; font-size: 0.9rem; }
        .about { padding: 5rem 5%; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        .about img { width: 100%; border-radius: 8px; }
        .about h2 { font-size: 2rem; margin-bottom: 1rem; }
        .about p { margin-bottom: 1rem; color: #666; }
        .features { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem; }
        .feature { display: flex; align-items: center; gap: 0.5rem; }
        .feature span { color: var(--accent); font-size: 1.2rem; }
        .contact { padding: 5rem 5%; background: var(--dark); color: white; }
        .contact .section-title h2, .contact .section-title p { color: white; }
        .contact-form { max-width: 600px; margin: 0 auto; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; }
        .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 0.8rem; border: none; border-radius: 4px; font-size: 1rem; }
        .form-group textarea { height: 150px; resize: vertical; }
        .submit-btn { width: 100%; background: var(--accent); color: white; padding: 1rem; border: none; border-radius: 4px; font-size: 1rem; font-weight: bold; cursor: pointer; transition: background 0.3s; }
        .submit-btn:hover { background: #b8954f; }
        footer { background: var(--primary); color: white; padding: 2rem 5%; text-align: center; }
        footer p { opacity: 0.7; }
        @media (max-width: 768px) { .hero h1 { font-size: 2rem; } .about { grid-template-columns: 1fr; } nav { display: none; } }
    </style>
</head>
<body>
    <header>
        <div class="logo">Hat<span>World</span></div>
        <nav>
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
    
    <section id="home" class="hero">
        <div>
            <h1>Premium Hat Manufacturer</h1>
            <p>Direct from factory to your business. Wholesale pricing for global retailers.</p>
            <a href="#contact" class="btn">Get a Quote</a>
        </div>
    </section>
    
    <section id="products" class="categories">
        <div class="section-title">
            <h2>Our Products</h2>
            <p>Quality hats for every style</p>
        </div>
        
        <div class="category-grid">
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400" alt="Baseball Caps">
                <h3>Baseball Caps</h3>
                <p>Classic 6-panel caps, embroidered logos, bulk orders</p>
            </div>
            
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400" alt="Beanies">
                <h3>Beanies</h3>
                <p>Knitted winter hats, custom patterns, warm & stylish</p>
            </div>
            
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400" alt="Bucket Hats">
                <h3>Bucket Hats</h3>
                <p>Trendy sun protection, reversible styles</p>
            </div>
            
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=400" alt="Snapback Caps">
                <h3>Snapback Caps</h3>
                <p>Adjustable snapback, flat brim, custom colors</p>
            </div>
            
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400" alt="Fedora">
                <h3>Fedora Hats</h3>
                <p>Classic formal style, leather & straw options</p>
            </div>
            
            <div class="category-card">
                <img src="https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400" alt="Work Caps">
                <h3>Work & Safety Caps</h3>
                <p>Hi-vis caps, custom branding, industrial use</p>
            </div>
        </div>
    </section>
    
    <section id="about" class="about">
        <img src="https://images.unsplash.com/photo-1606166325695-53f2c0e0f020?w=600" alt="Factory">
        <div>
            <h2>Your Trusted Hat Manufacturer</h2>
            <p>We are a professional hat manufacturer with 10+ years of experience. We produce high-quality caps and hats for brands worldwide.</p>
            <p>From design to delivery, we handle everything in-house to ensure the best quality and competitive prices.</p>
            
            <div class="features">
                <div class="feature"><span>✓</span> MOQ: 50 pcs/style</div>
                <div class="feature"><span>✓</span> Custom Logo</div>
                <div class="feature"><span>✓</span> Sample Available</div>
                <div class="feature"><span>✓</span> Global Shipping</div>
            </div>
        </div>
    </section>
    
    <section id="contact" class="contact">
        <div class="section-title">
            <h2>Get a Quote</h2>
            <p>Tell us what you need. We'll get back within 24 hours.</p>
        </div>
        
        <form class="contact-form" id="inquiryForm">
            <div class="form-group">
                <label>Your Name *</label>
                <input type="text" name="name" required>
            </div>
            
            <div class="form-group">
                <label>Company Name</label>
                <input type="text" name="company">
            </div>
            
            <div class="form-group">
                <label>Email Address *</label>
                <input type="email" name="email" required>
            </div>
            
            <div class="form-group">
                <label>Phone/WhatsApp</label>
                <input type="tel" name="phone">
            </div>
            
            <div class="form-group">
                <label>Interested Products *</label>
                <select name="products" required>
                    <option value="">Select a category</option>
                    <option value="Baseball Caps">Baseball Caps</option>
                    <option value="Beanies">Beanies</option>
                    <option value="Bucket Hats">Bucket Hats</option>
                    <option value="Snapback Caps">Snapback Caps</option>
                    <option value="Fedora">Fedora</option>
                    <option value="Work Caps">Work & Safety Caps</option>
                    <option value="Multiple">Multiple Types</option>
                </select>
            </div>
            
            <div class="form-group">
                <label>Quantity (pairs)</label>
                <input type="number" name="quantity" min="50" placeholder="Minimum 50">
            </div>
            
            <div class="form-group">
                <label>Message / Custom Requirements</label>
                <textarea name="message" placeholder="Tell us about your custom requirements, colors, logo placement, etc."></textarea>
            </div>
            
            <button type="submit" class="submit-btn">Send Inquiry</button>
        </form>
    </section>
    
    <footer>
        <p>&copy; 2026 HatWorld Manufacturing. All rights reserved.</p>
    </footer>
    
    <script>
        document.getElementById('inquiryForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            const subject = encodeURIComponent('New Wholesale Inquiry from ' + data.name);
            const body = encodeURIComponent('Name: ' + data.name + '\nCompany: ' + data.company + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\nProducts: ' + data.products + '\nQuantity: ' + data.quantity + '\nMessage: ' + data.message);
            window.location.href = 'mailto:your@email.com?subject=' + subject + '&body=' + body;
            alert('Thank you! Your email client has opened. Please send the email to complete your inquiry.');
        });
    </script>
</body>
</html>`;

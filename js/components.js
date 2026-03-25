/* =============================================================
   K3P CONSTRUCTION — SHARED COMPONENTS (v2)
   Injects header and footer on every page.
   ← EDIT CONTACT DETAILS, NAV LINKS, FOOTER COPY HERE
   ============================================================= */

function injectHeader() {
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="header-inner">

      <!-- LOGO: Drop assets/logo.png to replace the placeholder -->
      <a href="index.html" class="site-logo" aria-label="K3P Construction — Home">
        <img
          src="assets/logo.png"
          alt="K3P Construction"
          class="logo-img"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <span class="logo-placeholder" style="display:none;">K3P Construction</span>
      </a>

      <!-- Desktop Nav -->
      <nav class="nav-desktop" aria-label="Main navigation">
        <ul class="nav-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
        <a href="contact.html" class="btn btn--primary btn--sm">Get a Free Quote</a>
      </nav>

      <!-- Mobile Toggle -->
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <!-- Mobile Nav Drawer — sits behind toggle at z-index 1000 -->
    <nav class="nav-mobile" aria-label="Mobile navigation" aria-hidden="true">
      <button class="nav-mobile-close" aria-label="Close menu">&times;</button>
      <ul class="nav-mobile-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="services.html">Services</a></li>
        <li><a href="projects.html">Projects</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="nav-mobile-cta">
        <a href="contact.html" class="btn btn--primary">Get a Free Quote</a>
      </div>
    </nav>
  `;
  document.body.prepend(header);
}

function injectFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">

        <!-- Brand -->
        <div class="footer-brand">
          <div class="footer-logo">
            <!-- LOGO: Replace assets/logo.png -->
            <img
              src="assets/logo.png"
              alt="K3P Construction"
              class="footer-logo-img"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"
            />
            <span class="footer-logo-placeholder" style="display:none;">K3P Construction</span>
          </div>
          <p>Premium renovations and construction services delivered with precision,
          transparency, and craftsmanship that lasts.</p>
          <!-- Social links — update hrefs when accounts are ready -->
          <div class="social-links">
            <a href="https://www.facebook.com/profile.php?id=61583749423982" class="social-link" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/k3pconstruction/" class="social-link" aria-label="Instagram">in</a>
            <a href="#" class="social-link" aria-label="Houzz">h</a>
          </div>
        </div>

        <!-- Pages -->
        <div class="footer-col">
          <h4>Pages</h4>
          <nav class="footer-nav">
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="services.html">Services</a>
            <a href="projects.html">Projects</a>
            <a href="contact.html">Contact</a>
          </nav>
        </div>

        <!-- Services -->
        <div class="footer-col">
          <h4>Services</h4>
          <nav class="footer-nav">
            <a href="services.html">Kitchen Renovations</a>
            <a href="services.html">Bathroom Renovations</a>
            <a href="services.html">Basement Finishing</a>
            <a href="services.html">Interior Renovations</a>
            <a href="services.html">General Contracting</a>
            <a href="services.html">Custom Projects</a>
          </nav>
        </div>

        <!-- Contact — EDIT DETAILS HERE -->
        <div class="footer-col">
          <h4>Contact</h4>
          <div class="footer-contact-item">
            <strong>Phone</strong>
            <a href="tel:+15141234567">(514) 123-4567</a>
          </div>
          <div class="footer-contact-item">
            <strong>Email</strong>
            <a href="mailto:info@k3pconstruction.com">info@k3pconstruction.com</a>
          </div>
          <div class="footer-contact-item">
            <strong>Service Area</strong>
            <span>Montreal &amp; Greater Area</span>
          </div>
          <div class="footer-cta-note">
            Ready to start your project?<br>
            <a href="contact.html" style="color:var(--color-gold);font-weight:600;">Get a free quote →</a>
          </div>
        </div>

      </div>

      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} K3P Construction. All rights reserved. Montreal, QC</p>
         <p>Website made by Nimbify Studio</p>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

document.addEventListener('DOMContentLoaded', function () {
  injectHeader();
  injectFooter();
});

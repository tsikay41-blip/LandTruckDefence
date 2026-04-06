const layout = {
  header: `
    <header>
      <div class="logo">
        <span class="logo-slash">//</span> LAND<span class="logo-text">TRUCK</span> DEFENCE
      </div>
      <nav>
        <ul>
          <li><a href="index.html" id="nav-home">ГОЛОВНА</a></li>
          <li><a href="products.html" id="nav-products">ПРОДУКЦІЯ</a></li>
          <li><a href="blog.html" id="nav-blog">БЛОГ</a></li>
          <li><a href="history.html" id="nav-history">ІСТОРІЯ</a></li>
        </ul>
      </nav>
      <div class="header-actions">
        <button class="btn btn-sm">ЗВ'ЯЗОК</button>
      </div>
    </header>
  `,
  footer: `
    <footer>
      <div class="footer-grid">
        <div class="footer-column">
          <div class="logo">
            <span class="logo-slash">//</span> LANDTRUCK
          </div>
          <p id="footer-about-text">Лидер у розробці автономних бойових комплексів та броньованої техніки наступного покоління.</p>
        </div>
        <div class="footer-column">
          <h4>ПРОДУКТИ</h4>
          <a href="products.html">Бронемашини</a>
          <a href="products.html">UGV Роботи</a>
          <a href="products.html">Модульні платформи</a>
        </div>
        <div class="footer-column">
          <h4>КОНТАКТИ</h4>
          <div id="footer-contact-text">
            <p>Email: contact@landtruck.mil</p>
            <p>Тел: +380 44 123 45 67</p>
            <p>Київ, Україна</p>
          </div>
        </div>
        <div class="footer-column">
          <h4>СЛІДКУЙТЕ</h4>
          <div class="social-links">
            <a href="#">LINKEDIN</a>
            <a href="#">X-DEFENSE</a>
          </div>
        </div>
      </div>
      <div style="text-align: center; margin-top: 50px; opacity: 0.3; font-family: monospace;">
        &copy; 2026 LANDTRUCK DEFENCE. ВСІ ПРАВА ЗАХИЩЕНІ.
      </div>
    </footer>
  `
};

document.addEventListener('DOMContentLoaded', () => {
  const container = document.body;
  
  // Create Main Header
  const headerElement = document.createElement('div');
  headerElement.innerHTML = layout.header;
  container.prepend(headerElement);

  // Create Main Footer
  const footerElement = document.createElement('div');
  footerElement.innerHTML = layout.footer;
  container.appendChild(footerElement);

  // Global Site Settings fetcher (Dynamic content)
  const loadSiteSettings = async () => {
    try {
      const { supabase } = await import('./supabase.js');
      const { data, error } = await supabase.from('site_settings').select('*');
      if (!error && data) {
        data.forEach(s => {
          const el = document.getElementById(`${s.key.replace(/_/g, '-')}-text`);
          if (el) {
            if (s.key === 'hero_title' || s.key === 'footer_contact') {
              el.innerHTML = s.value.replace(/\n/g, '<br>');
            } else {
              el.textContent = s.value;
            }
          }
        });
      }
    } catch (e) {
      console.warn('Settings loader: Supabase not reachable or local file access issue.');
    }
  };
  loadSiteSettings();

  // Set active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Reveal Animations
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    observer.observe(el);
  });
});

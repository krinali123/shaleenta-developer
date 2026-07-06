

(function () {

  const path = window.location.pathname.split('/').pop() || 'index.html';

  function isActive(href) {
    const page = href.split('/').pop();
    if (page === 'index.html' && (path === '' || path === 'index.html')) return true;
    return page !== 'index.html' && path === page;
  }

  function navLink(href, label) {
    const active = isActive(href)
      ? ' class="text-white border-b-2 border-[#f6a400] pb-1"'
      : '';
    return `<li><a href="${href}"${active}>${label}</a></li>`;
  }

  function mobileNavLink(href, label) {
    const active = isActive(href)
      ? ' class="text-[#f6a400] border-b border-[#f6a400] pb-2 inline-block"'
      : '';
    return `<li><a href="${href}"${active}>${label}</a></li>`;
  }

  /* ---- HEADER HTML ---- */
  const headerHTML = `
    <!-- Mobile Menu -->
    <div id="mobile-menu"
        class="fixed top-0 left-[-100%] w-[280px] h-screen z-[999] transition-all duration-500 bg-[linear-gradient(135deg,_#0f172a_0%,_#1e293b_50%,_#334155_100%)] shadow-2xl">

        <!-- Top -->
        <div class="flex items-center justify-between p-5 border-b border-white/10">

            <!-- LOGO -->
            <div onclick="window.location.href='index.html'" class="flex items-center gap-2 cursor-pointer shrink-0">
                <img src="/assets/images/svg/logo.webp" alt="logo" class="w-[32px] object-contain shrink-0">
                <div class="flex items-center">
                    <img src="/assets/images/svg/logo1 (1).webp" alt="Shaleenta Text Logo" class="w-[120px] object-contain">
                </div>
            </div>

            <!-- CLOSE BUTTON -->
            <button id="close-menu"
                class="w-10 h-10 rounded-md border border-white/20 text-white flex items-center justify-center shrink-0">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>

        <!-- Menu Links -->
        <div class="p-6">
            <ul class="flex flex-col gap-6 text-white text-lg font-medium">
                ${mobileNavLink('index.html', 'Home')}
                ${mobileNavLink('project.html', 'Projects')}
                ${mobileNavLink('about.html', 'About')}
                ${mobileNavLink('contact.html', 'Contact')}

                <div class="flex items-center gap-3">
                    <button class="w-11 h-11 rounded-md border border-white/20 text-white flex items-center justify-center">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                    <button class="w-11 h-11 rounded-md border border-white/20 text-white flex items-center justify-center">
                        <i class="fa-regular fa-envelope"></i>
                    </button>
                </div>
                <div class="flex items-center gap-3">
                    <a href="contact.html"
                        class="mt-8 w-full h-[52px] rounded-[14px] bg-[#f6a400] text-black font-bold text-[15px] inline-flex items-center justify-center">
                        Enquiry Now
                    </a>
                </div>
            </ul>
        </div>
    </div>

    <!-- Overlay -->
    <div id="menu-overlay" class="fixed inset-0 bg-black/50 z-[998] hidden lg:hidden"></div>

    <!-- ================= HEADER ================= -->
    <header class="fixed top-0 left-0 w-full z-50 bg-[#08142f]/95 border-b border-white/10 backdrop-blur-md">
        <div class="container-box">
            <div class="flex items-center justify-between py-4">

                <!-- Logo -->
                <div onclick="window.location.href='index.html'" class="flex items-center gap-2 sm:gap-3 cursor-pointer shrink-0">
                    <img src="/assets/images/svg/logo.webp" alt="logo"
                        class="w-[34px] sm:w-[40px] md:w-[45px] object-contain shrink-0">
                    <div class="flex items-center">
                        <img src="/assets/images/svg/logo1 (1).webp" alt="Shaleenta Text Logo"
                            class="w-[120px] sm:w-[145px] md:w-[190px] h-auto object-contain">
                    </div>
                </div>

                <!-- Desktop Menu -->
                <ul class="hidden lg:flex items-center gap-10 text-white text-[15px] font-medium">
                    ${navLink('index.html', 'Home')}
                    ${navLink('project.html', 'Projects')}
                    ${navLink('about.html', 'About')}
                    ${navLink('contact.html', 'Contact')}
                </ul>

                <!-- Right Buttons -->
                <div class="flex items-center gap-3">
                 <a href="tel:+919054542143">
                    <button class="hidden md:flex items-center justify-center w-10 h-10 rounded-md border border-white/20 text-white">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                    </a>
                    <a href="mailto:shaleentabuildcon92@gmail.com">
                        <button class="hidden md:flex items-center justify-center w-10 h-10 rounded-md border border-white/20 text-white">
                            <i class="fa-regular fa-envelope"></i>
                        </button>
                    </a>
                    <a href="contact.html"
                        class="hidden md:inline-flex main-btn px-6 py-3 ml-3 rounded-md text-md font-extrabold">
                        Enquiry Now
                    </a>
                    <button id="menu-btn"
                        class="lg:hidden w-11 h-11 rounded-md border border-white/20 text-white flex items-center justify-center">
                        <i class="fa-solid fa-bars text-lg"></i>
                    </button>
                </div>

            </div>
        </div>
    </header>
  `;

  /* ---- FOOTER HTML ---- */
  const footerHTML = `
    <!-- ================= FOOTER ================= -->
    <footer class="bg-[#08142f] py-20">
        <div class="container-box grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-white">

            <div>
                <div onclick="window.location.href='index.html'" class="flex items-center gap-3 cursor-pointer">
                    <img src="/assets/images/svg/logo.webp" alt="logo" class="w-[45px]">
                    <div>
                        <img src="/assets/images/svg/logo1 (1).webp" alt="Shaleenta Text Logo"
                            class="w-[160px] md:w-[190px] object-contain">
                    </div>
                </div>
                <p class="mt-6 text-gray-300 leading-relaxed">
                    Building Surat's future business landmarks with premium construction and visionary design.
                </p>
            </div>

            <div>
                <h3 class="text-2xl font-bold">Quick Links</h3>
                <ul class="space-y-4 mt-6 text-gray-300">
                    <li onclick="window.location.href='project.html'" class="cursor-pointer">Astron Business Center</li>
                    <li onclick="window.location.href='about.html'" class="cursor-pointer">About Us</li>
                    <li onclick="window.location.href='invest.html'" class="cursor-pointer">Investment Guide</li>
                    <li onclick="window.location.href='gallery.html'" class="cursor-pointer">Gallery</li>
                </ul>
            </div>

            <div>
                <h3 class="text-2xl font-bold">Contact</h3>
                <ul class="space-y-4 mt-6 text-gray-300">
                    <li> <a href="https://maps.app.goo.gl/DrqLW4tWuZpXJaeeA?g_st=com.google.maps.preview.copy" target="_blank" class="text-gray-300 hover:text-white transition">Astron Business Center - ABC
 300 FT. Outer Ring Road, BH. Sagvadi, Sarthana Jakat Naka.</a></li>
                    <li> <a href="tel:+919054542143" class="text-gray-300 hover:text-white transition">+91 90545 42143</a></li>
                    <li> <a href="mailto:shaleentabuildcon92@gmail.com" class="text-gray-300 hover:text-white transition">shaleentabuildcon92@gmail.com</a></li>
                </ul>
            </div>

            <div>
                <h3 class="text-2xl font-bold">Newsletter</h3>
                <p class="text-gray-300 mt-5">Subscribe for latest property updates.</p>
                <div class="flex items-center gap-3 mt-6">
                    <input type="email" placeholder="Email Address"
                        class="w-full h-[45px] bg-[#16233f] border border-white/10 rounded-xl px-8 text-white placeholder:text-[#a8b0c3] outline-none">
                    <button
                        class="h-[45px] px-8 rounded-xl font-semibold text-black bg-[linear-gradient(135deg,_#f59e0b_0%,_#d97706_50%,_#b45309_100%)]">
                        Go
                    </button>
                </div>
            </div>

        </div>

        <div class="container-box border-t border-white/10 mt-14 pt-8 text-center text-gray-400">
            © 2026 Shaleenta Buildcon. All rights reserved.
        </div>
    </footer>

    <!-- FLOATING BUTTONS -->
    <div class="fixed bottom-5 right-5 z-[999] flex flex-col-reverse md:flex-row items-center gap-3">
        <button id="scrollTopBtn" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"
            class="w-[58px] h-[58px] rounded-full bg-[#f6a400] text-black shadow-xl flex items-center justify-center text-[20px] opacity-0 invisible transition-all duration-300">
            <i class="fa-solid fa-arrow-up"></i>
        </button>
        <a href="https://wa.me/919054542143" target="_blank"
            class="w-[58px] h-[58px] rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center text-[32px]">
            <i class="fa-brands fa-whatsapp"></i>
        </a>
    </div>
  `;

  /* ---- INJECT on DOM Ready ---- */
  function inject() {
 
    const headerWrapper = document.createElement('div');
    headerWrapper.id = 'shared-header';
    headerWrapper.innerHTML = headerHTML;
    document.body.insertBefore(headerWrapper, document.body.firstChild);

    
    const footerWrapper = document.createElement('div');
    footerWrapper.id = 'shared-footer';
    footerWrapper.innerHTML = footerHTML;
    document.body.appendChild(footerWrapper);


    initMobileMenu();
    initScrollTop();
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('menu-overlay');

    if (!menuBtn) return;

    menuBtn.addEventListener('click', () => {
      mobileMenu.style.left = '0';
      overlay.classList.remove('hidden');
    });

    closeMenuBtn.addEventListener('click', () => {
      mobileMenu.style.left = '-100%';
      overlay.classList.add('hidden');
    });

    overlay.addEventListener('click', () => {
      mobileMenu.style.left = '-100%';
      overlay.classList.add('hidden');
    });
  }

  function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.remove('opacity-0', 'invisible');
        scrollTopBtn.classList.add('opacity-100', 'visible');
      } else {
        scrollTopBtn.classList.remove('opacity-100', 'visible');
        scrollTopBtn.classList.add('opacity-0', 'invisible');
      }
    });
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }

})();

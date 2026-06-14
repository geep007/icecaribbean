/* GLOBAL JAVASCRIPT FOR ICE CARIBBEAN */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Navigation
    // ==========================================
    const topBar = document.getElementById('Top_bar');
    const headerWrapper = document.getElementById('Header_wrapper');
    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            topBar.classList.add('is-sticky');
            headerWrapper.classList.add('sticky-active');
        } else {
            topBar.classList.remove('is-sticky');
            headerWrapper.classList.remove('sticky-active');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ==========================================
    // 2. Mobile Menu Drawer Toggle
    // ==========================================
    const menuToggle = document.querySelector('.responsive-menu-toggle');
    const sideSlide = document.getElementById('Side_slide');
    const bodyOverlay = document.getElementById('body_overlay');
    const closeBtn = document.querySelector('#Side_slide .close');

    const openMobileMenu = (e) => {
        if (e) e.preventDefault();
        sideSlide.classList.add('active');
        bodyOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = (e) => {
        if (e) e.preventDefault();
        sideSlide.classList.remove('active');
        bodyOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
    if (closeBtn)    closeBtn.addEventListener('click', closeMobileMenu);
    if (bodyOverlay) bodyOverlay.addEventListener('click', closeMobileMenu);

    // ==========================================
    // 3. Clone Desktop Menu to Mobile Drawer
    // ==========================================
    const desktopMenu = document.getElementById('menu-main-menu');
    const mobileMenuContainer = document.querySelector('#Side_slide .menu_wrapper');

    if (desktopMenu && mobileMenuContainer) {
        const mobileMenuCloned = desktopMenu.cloneNode(true);
        mobileMenuCloned.id = 'menu-mobile-menu';
        mobileMenuCloned.className = 'menu-mobile';
        mobileMenuContainer.appendChild(mobileMenuCloned);

        // Accordion for parent items in mobile
        const parentItems = mobileMenuCloned.querySelectorAll('.menu-item-has-children');
        parentItems.forEach(item => {
            const link = item.querySelector(':scope > a');
            if (!link) return;

            const arrow = document.createElement('span');
            arrow.className = 'menu-toggle-arrow';
            arrow.innerHTML = ' ▼';
            arrow.style.cssText = 'color:#fff;font-size:0.75rem;margin-left:8px;cursor:pointer;';
            link.appendChild(arrow);

            link.addEventListener('click', (e) => {
                e.preventDefault();
                item.classList.toggle('open');
                arrow.innerHTML = item.classList.contains('open') ? ' ▲' : ' ▼';
            });
        });
    }

});

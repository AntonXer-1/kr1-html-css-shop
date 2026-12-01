// Высота меню меняется при переносе ссылок: якоря не должны попадать под шапку.
const pageHeader = document.querySelector('.site-header');
if (pageHeader) {
    const updateHeaderHeight = () => {
        document.documentElement.style.setProperty('--header-height', pageHeader.getBoundingClientRect().height + 'px');
    };
    updateHeaderHeight();
    new ResizeObserver(updateHeaderHeight).observe(pageHeader);
}

const menuButton = document.querySelector('.site-nav-toggle');
const siteNav = document.querySelector('.site-nav');
if (menuButton && siteNav) {
    pageHeader.dataset.menuReady = '';
    menuButton.hidden = false;

    function setMenuOpen(open) {
        pageHeader.toggleAttribute('data-menu-open', open);
        menuButton.setAttribute('aria-expanded', String(open));
    }

    menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false'));
    siteNav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenuOpen(false);
    });
    pageHeader.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && pageHeader.hasAttribute('data-menu-open')) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });
}

const backTop = document.querySelector('.back-top');
if (backTop) {
    function updateBackTop() {
        backTop.hidden = window.scrollY < 240;
    }
    updateBackTop();
    window.addEventListener('scroll', updateBackTop, { passive: true });
    backTop.addEventListener('click', () => {
        const main = document.querySelector('main');
        main.tabIndex = -1;
        main.focus({ preventScroll: true });
    });
}

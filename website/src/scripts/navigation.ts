export function initNavigation(): () => void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]');
  const iconOpen = document.querySelector<HTMLElement>('[data-menu-icon-open]');
  const iconClose = document.querySelector<HTMLElement>('[data-menu-icon-close]');
  const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]');

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!toggleBtn || !mobileNav) {
    return () => window.removeEventListener('scroll', onScroll);
  }

  const setOpen = (open: boolean, returnFocus = false) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.classList.toggle('is-open', open);
    if (iconOpen && iconClose) {
      iconOpen.hidden = open;
      iconClose.hidden = !open;
    }
    if (!open && returnFocus) {
      toggleBtn.focus();
    }
  };

  const onToggle = () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  };

  const onLinkClick = () => setOpen(false);

  const onResize = () => {
    if (window.innerWidth >= 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  };

  toggleBtn.addEventListener('click', onToggle);
  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', onResize, { passive: true });
  mobileLinks.forEach((link) => link.addEventListener('click', onLinkClick));

  return () => {
    window.removeEventListener('scroll', onScroll);
    toggleBtn.removeEventListener('click', onToggle);
    document.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', onResize);
    mobileLinks.forEach((link) => link.removeEventListener('click', onLinkClick));
  };
}

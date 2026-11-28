// Collapsed menu at or below this width; above it, primary links plus the Dashboard dropdown fit one row.
export const NAV_COLLAPSE_QUERY = '(max-width: 1100px)';

export function initializeNavigation({ document, matchMedia }) {
  const header = document.querySelector('#masthead');
  const nav = document.querySelector('#primary-nav');
  const toggle = document.querySelector('#nav-toggle');
  const picker = document.querySelector('#theme-control');
  const trigger = document.querySelector('#theme-trigger');
  const mobile = matchMedia(NAV_COLLAPSE_QUERY);
  const menu = initializeMenu({ document, mobile });
  let open = false;

  function setOpen(value) {
    open = mobile.matches && value;
    nav.hidden = mobile.matches && !open;
    toggle.hidden = !mobile.matches;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  header.dataset.navReady = 'true';
  setOpen(false);
  toggle.addEventListener('click', () => {
    picker.open = false;
    setOpen(!open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  picker.addEventListener('toggle', () => {
    if (picker.open) setOpen(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!picker.contains(event.target)) picker.open = false;
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (menu?.isOpen()) {
      menu.close(true);
    } else if (picker.open) {
      picker.open = false;
      trigger.focus();
    } else if (open) {
      setOpen(false);
      toggle.focus();
    }
  });
  header.addEventListener('focusout', (event) => {
    if (!header.contains(event.relatedTarget)) {
      picker.open = false;
      setOpen(false);
    }
  });
  mobile.addEventListener('change', () => {
    const focusWasInNav = nav.contains(document.activeElement);
    menu?.close(false);
    setOpen(false);
    if (mobile.matches && focusWasInNav) toggle.focus();
  });
}

// The Dashboard disclosure (lab §5.1 Portfolio pattern). Desktop: a button with aria-expanded opens a
// dropdown on fine-pointer hover or on click/Enter/Space; Escape closes and returns focus; leaving,
// outside pointer-down, focus leaving and link activation close it. Collapsed menu and no-JS: the
// views are listed inline under a heading and the button stays hidden.
export function initializeMenu({ document, mobile }) {
  const container = document.querySelector('#dashboard-nav');
  const button = document.querySelector('#dashboard-button');
  const panel = document.querySelector('#dashboard-menu');
  if (!container || !button || !panel) return null;
  let open = false;
  let hoverOpened = false;

  function set(value) {
    open = !mobile.matches && value;
    if (!open) hoverOpened = false;
    button.hidden = mobile.matches;
    panel.hidden = !mobile.matches && !open;
    button.setAttribute('aria-expanded', String(open));
  }
  const close = (returnFocus) => {
    set(false);
    if (returnFocus) button.focus();
  };

  set(false);
  container.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse' || mobile.matches) return;
    hoverOpened = true;
    set(true);
  });
  container.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && hoverOpened) set(false);
  });
  // A mouse click right after hover-opening keeps the menu open; keyboard activation (detail 0) toggles.
  button.addEventListener('click', (event) => set(event.detail > 0 && hoverOpened ? true : !open));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) set(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!container.contains(event.target)) set(false);
  });
  container.addEventListener('focusout', (event) => {
    if (!container.contains(event.relatedTarget)) set(false);
  });
  return { isOpen: () => open, close, set };
}

/* NOFI — phone menu.
 *
 * Below the md breakpoint (768px) the header's link row is hidden, so this script adds a
 * Menu button to the header and a panel with the same links, built from the page's own
 * <nav> so the two never drift apart. On phones the header's "Register now" button moves
 * into the panel, which keeps the header on one line.
 * Load it before i18n.js so the French switch translates the panel too.
 */
(function () {
  'use strict';

  var header = document.querySelector('header');
  var nav = header && header.querySelector('nav');
  if (!header || !nav) return;
  var row = nav.parentElement;
  var actions = row.lastElementChild;           // the group with EN/FR and Register now
  var register = actions && actions.querySelector('a[href*="RegistrationIntake"]');

  var ICON_MENU = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var ICON_CLOSE = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  // The panel: one large row per link, the current page marked, then Register now.
  var panel = document.createElement('nav');
  panel.id = 'nofi-phone-menu';
  panel.setAttribute('aria-label', 'Site menu');
  panel.hidden = true;
  panel.className = 'md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin pb-gutter-lg overflow-y-auto';
  panel.style.maxHeight = 'calc(100dvh - 5rem)';
  var list = '<ul class="flex flex-col py-gutter-sm">';
  nav.querySelectorAll('a').forEach(function (a) {
    var current = a.getAttribute('aria-current') === 'page';
    list += '<li><a href="' + a.getAttribute('href') + '"' + (current ? ' aria-current="page"' : '') +
      ' class="flex items-center justify-between min-h-[52px] border-b border-light-outline-variant font-body text-title-md ' +
      (current ? 'text-light-primary font-semibold' : 'text-light-on-surface') + '">' +
      '<span>' + a.textContent.trim() + '</span>' +
      (current ? '<span aria-hidden="true" class="w-2 h-2 rounded-full bg-light-secondary"></span>' : '') + '</a></li>';
  });
  list += '</ul>';
  panel.innerHTML = list;
  if (register) {
    var cta = document.createElement('a');
    cta.href = register.getAttribute('href');
    cta.className = 'mt-gutter-md flex items-center justify-center min-h-[52px] rounded-full bg-light-secondary text-light-on-secondary font-body text-label-lg';
    cta.innerHTML = '<span>Register now</span>';
    panel.appendChild(cta);
    // On phones the header keeps only the language switch and the Menu button.
    register.classList.add('hidden', 'md:inline-flex');
  }
  header.appendChild(panel);

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'md:hidden inline-flex items-center justify-center w-12 h-12 -mr-gutter-xs rounded-full text-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary';
  button.setAttribute('aria-controls', panel.id);
  // Both icons stay in the button and only their visibility changes: replacing the tapped
  // element would detach it before the outside-tap check below runs, closing the menu again.
  button.innerHTML = '<span data-icon="open">' + ICON_MENU + '</span><span data-icon="close" hidden>' + ICON_CLOSE + '</span>';
  actions.appendChild(button);

  function setOpen(open, focusButton) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    button.querySelector('[data-icon=open]').hidden = open;
    button.querySelector('[data-icon=close]').hidden = !open;
    if (!open && focusButton) button.focus();
  }
  setOpen(false);

  button.addEventListener('click', function () { setOpen(panel.hidden); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false, true);
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !header.contains(e.target)) setOpen(false);
  });
  // Turning a phone to landscape or widening the window past md closes it.
  window.matchMedia('(min-width: 768px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
})();

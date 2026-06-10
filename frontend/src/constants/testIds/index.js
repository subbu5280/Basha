// Centralised data-testid registry
export const NAV = {
  logo: "nav-logo",
  menuLink: "nav-menu-link",
  aboutLink: "nav-about-link",
  howLink: "nav-how-link",
  contactLink: "nav-contact-link",
  callBtn: "nav-call-btn",
  orderBtn: "nav-order-btn",
  mobileToggle: "nav-mobile-toggle",
  adminLink: "nav-admin-link",
};

export const HERO = {
  root: "hero-root",
  ctaOrder: "hero-cta-order",
  ctaCall: "hero-cta-call",
  ctaWhatsapp: "hero-cta-whatsapp",
};

export const MENU = {
  section: "menu-section",
  card: (id) => `menu-card-${id}`,
  orderBtn: (id) => `menu-order-${id}`,
};

export const FORM = {
  root: "order-form",
  name: "order-input-name",
  phone: "order-input-phone",
  plates: "order-input-plates",
  date: "order-input-date",
  time: "order-input-time",
  address: "order-input-address",
  item: "order-input-item",
  notes: "order-input-notes",
  submit: "order-submit",
};

export const HOW = {
  section: "how-section",
  step: (n) => `how-step-${n}`,
};

export const ABOUT = {
  section: "about-section",
};

export const TESTI = {
  section: "testi-section",
  card: (i) => `testi-card-${i}`,
};

export const FOOTER = {
  root: "footer",
  callLink: "footer-call",
  whatsapp: "footer-whatsapp",
  adminLink: "footer-admin",
};

export const ADMIN = {
  page: "admin-page",
  refresh: "admin-refresh",
  statTotal: "admin-stat-total",
  statNew: "admin-stat-new",
  statPlates: "admin-stat-plates",
  statCompleted: "admin-stat-completed",
  row: (id) => `admin-row-${id}`,
  statusSelect: (id) => `admin-status-${id}`,
  emptyState: "admin-empty",
};

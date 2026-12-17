// Static site generator: `node build.js` writes all HTML pages to the project root.
const fs = require("fs");
const path = require("path");
const legal = require("./legal");
const blog = require("./blog");

// ---- Site Configuration ----
const SITE = {
  name: "CaliPartner",
  domain: "https://www.calipartner.site",
  appUrl: "https://app.calipartner.site",
  email: "support@calipartner.site",
  legalName: "CaliPartner",
  address: "India",
  updated: "October 2026",
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION || "",
  bingVerification: process.env.BING_SITE_VERIFICATION || "",
};

// ---- Official Brand Logo SVG ----
const officialLogoSvg = `<svg class="brand-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="34" height="34" role="img" aria-label="CaliPartner Logo">
  <!-- Rounded Brown Background (Transparent Outside) -->
  <rect x="0" y="0" width="1000" height="1000" rx="225" ry="225" fill="#471A06" />

  <g fill="#FDECCF">
    <!-- Left Person -->
    <circle cx="386" cy="347" r="49" />
    <path d="M 162 725 C 215 670, 238 620, 248 550 C 260 465, 305 398, 376 402 C 430 405, 475 392, 523 364 C 531 360, 533 367, 527 375 C 495 420, 452 446, 405 458 C 382 464, 372 488, 381 498 C 418 518, 446 552, 458 598 C 459 603, 444 609, 437 608 C 408 575, 365 560, 333 572 C 321 577, 314 590, 303 608 C 268 668, 224 708, 165 728 C 161 729, 160 727, 162 725 Z" />

    <!-- Right Person -->
    <circle cx="653" cy="181" r="51" />
    <path d="M 548 353 C 585 305, 632 252, 680 232 C 735 210, 785 238, 812 302 C 838 364, 832 432, 815 488 C 813 493, 799 493, 797 487 C 788 442, 775 412, 754 412 C 735 412, 705 438, 668 480 C 632 522, 602 562, 577 593 C 574 596, 582 572, 595 540 C 625 468, 665 405, 681 362 C 692 332, 682 306, 658 310 C 628 315, 588 345, 556 358 C 548 361, 544 358, 548 353 Z" />

    <!-- Step 1 (Left Bar) -->
    <path d="M 195 732 H 322 A 36 36 0 0 1 358 768 V 861 H 195 A 64.5 64.5 0 0 1 195 732 Z" />

    <!-- Step 2 (Middle Bar) -->
    <path d="M 432 616 H 570 A 52 52 0 0 1 622 668 V 861 H 380 V 668 A 52 52 0 0 1 432 616 Z" />

    <!-- Step 3 (Right Bar) -->
    <path d="M 698 502 H 835 A 54 54 0 0 1 889 556 V 807 A 54 54 0 0 1 835 861 H 644 V 556 A 54 54 0 0 1 698 502 Z" />
  </g>
</svg>`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="100%" height="100%">
  <!-- Rounded Brown Background (Transparent Outside) -->
  <rect x="0" y="0" width="1000" height="1000" rx="225" ry="225" fill="#471A06" />

  <g fill="#FDECCF">
    <!-- Left Person -->
    <circle cx="386" cy="347" r="49" />
    <path d="M 162 725 C 215 670, 238 620, 248 550 C 260 465, 305 398, 376 402 C 430 405, 475 392, 523 364 C 531 360, 533 367, 527 375 C 495 420, 452 446, 405 458 C 382 464, 372 488, 381 498 C 418 518, 446 552, 458 598 C 459 603, 444 609, 437 608 C 408 575, 365 560, 333 572 C 321 577, 314 590, 303 608 C 268 668, 224 708, 165 728 C 161 729, 160 727, 162 725 Z" />

    <!-- Right Person -->
    <circle cx="653" cy="181" r="51" />
    <path d="M 548 353 C 585 305, 632 252, 680 232 C 735 210, 785 238, 812 302 C 838 364, 832 432, 815 488 C 813 493, 799 493, 797 487 C 788 442, 775 412, 754 412 C 735 412, 705 438, 668 480 C 632 522, 602 562, 577 593 C 574 596, 582 572, 595 540 C 625 468, 665 405, 681 362 C 692 332, 682 306, 658 310 C 628 315, 588 345, 556 358 C 548 361, 544 358, 548 353 Z" />

    <!-- Step 1 (Left Bar) -->
    <path d="M 195 732 H 322 A 36 36 0 0 1 358 768 V 861 H 195 A 64.5 64.5 0 0 1 195 732 Z" />

    <!-- Step 2 (Middle Bar) -->
    <path d="M 432 616 H 570 A 52 52 0 0 1 622 668 V 861 H 380 V 668 A 52 52 0 0 1 432 616 Z" />

    <!-- Step 3 (Right Bar) -->
    <path d="M 698 502 H 835 A 54 54 0 0 1 889 556 V 807 A 54 54 0 0 1 835 861 H 644 V 556 A 54 54 0 0 1 698 502 Z" />
  </g>
</svg>`;

// ---- Icons ----
const I = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  food: '<path d="M4 3v7a3 3 0 0 0 3 3v8M10 3v7a3 3 0 0 1-3 3M7 3v7M18 21V3c-2.5 1.5-4 4.5-4 8v3h4"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  drop: '<path d="M12 2.7s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z"/>',
  steps: '<path d="M4 16c0-2 1.5-3 3-3s2 1 2 3-1 4-3 4-2-2-2-4zM13 8c0-2 1-4 3-4s3 1.5 3 3.5-1.5 3.5-3 3.5S13 10 13 8z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  trophy: '<path d="M4 19h16M7 19V9M17 19V9M7 9h10M12 9V5M9 5h6"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',
  heart: '<path d="M12 21s-8-5.3-8-11a5 5 0 0 1 8-3.9A5 5 0 0 1 20 10c0 5.7-8 11-8 11z"/>',
  hand: '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v7M15 11V7a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7c-3 0-4.5-1.5-6-4l-2-3a1.5 1.5 0 0 1 2.3-1.8L9 15"/>',
  sparkle: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  growth: '<path d="M22 7L13.5 15.5L8.5 10.5L2 17"/><polyline points="16 7 22 7 22 13"/>',
};

const icon = (n, cls = "") => `<div class="icon-chip ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg></div>`;

const playIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2.5v19l10-9.5z" fill="#1FBDB6"/><path d="M14 12l3.2-3.2L6 2.4z" fill="#B49AFC"/><path d="M14 12l-8 9.6 11.2-6.4z" fill="#F4B67D"/><path d="M17.2 8.8L14 12l3.2 3.2 3.4-1.9c1-.6 1-2 0-2.6z" fill="#F65C58"/></svg>`;
const appleIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="#F7F0E7"><path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4c.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-3.8zM14 5.4c.7-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3z"/></svg>`;

const stores = `<div class="store-row">
  <a class="store-btn store-btn-web" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer" id="btn-web-app">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    <span><small>Available Now</small><strong>Launch Web App</strong></span>
  </a>
  <button class="store-btn js-store-btn" data-platform="Android" id="btn-google-play" type="button" aria-label="Download on Google Play (Coming Soon)">
    ${playIcon}<span><small>Get it on</small><strong>Google Play</strong></span><span class="store-badge">Coming Soon</span>
  </button>
  <button class="store-btn js-store-btn" data-platform="iOS" id="btn-app-store" type="button" aria-label="Download on the App Store (Coming Soon)">
    ${appleIcon}<span><small>Download on the</small><strong>App Store</strong></span><span class="store-badge">Coming Soon</span>
  </button>
</div>`;

const NAV = [
  ["index.html", "Home"],
  ["features.html", "Features"],
  ["pricing.html", "Pricing"],
  ["blog.html", "Blog"],
  ["about.html", "About"],
  ["contact.html", "Contact"],
];

function comingSoonModal() {
  return `<div class="modal-overlay" id="coming-soon-modal" aria-hidden="true" role="dialog" aria-labelledby="modal-title">
  <div class="modal-box">
    <button class="modal-close-btn" id="modal-close-btn" aria-label="Close dialog">&times;</button>
    <div class="modal-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${I.zap}</svg>
    </div>
    <h3 id="modal-title"><span id="modal-platform-name">Mobile</span> App Coming Soon!</h3>
    <p>We are putting the final touches on our native Android and iOS mobile apps. In the meantime, you can track food, water, workouts, and pair up right now using our web application.</p>
    <div class="modal-actions">
      <a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">
        Open Web App (app.calipartner.site) &rarr;
      </a>
      <button class="btn btn-ghost" id="modal-dismiss-btn" type="button">Got it</button>
    </div>
  </div>
</div>`;
}

function layout({ file, title, desc, body, schema = null, ogType = "website", noindex = false, extraHead = "" }) {
  const canonicalUrl = `${SITE.domain}/${file === "index.html" ? "" : file}`;
  const robotsMeta = noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
  const nav = NAV.map(([f, l]) => `<a href="${f}"${f === file ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="author" content="CaliPartner">
${SITE.googleVerification ? `<meta name="google-site-verification" content="${SITE.googleVerification}">\n` : ""}${SITE.bingVerification ? `<meta name="msvalidate.01" content="${SITE.bingVerification}">\n` : ""}<meta name="theme-color" content="#0E0B08">
<meta name="robots" content="${robotsMeta}">
${noindex ? "" : `<meta name="googlebot" content="${robotsMeta}">\n<meta name="bingbot" content="${robotsMeta}">\n`}<link rel="canonical" href="${canonicalUrl}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:site_name" content="CaliPartner">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${SITE.domain}/assets/favicon.svg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@calipartner">
<meta name="twitter:creator" content="@calipartner">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${SITE.domain}/assets/favicon.svg">
${schema ? `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>` : ""}${extraHead}
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..700&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="site-header">
  <nav class="nav" aria-label="Main">
    <a class="brand" href="index.html" id="nav-brand">${officialLogoSvg}<span>${SITE.name}</span></a>
    <div class="nav-links" id="nav-links">${nav}</div>
    <div style="display:flex;gap:10px;align-items:center">
      <a class="btn btn-primary btn-sm" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer" id="nav-get-started">Get Started &rarr;</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="index.html">${officialLogoSvg}<span>${SITE.name}</span></a>
        <p>One app for you and your accountability partner. Track food, water, steps, workouts, and see your progress side by side.</p>
        ${stores}
      </div>
      <div><h4>Product</h4><ul>
        <li><a href="features.html">Features &amp; Specs</a></li>
        <li><a href="pricing.html">Plans &amp; Pricing</a></li>
        <li><a href="calorie-tracker.html">Calorie Tracker</a></li>
        <li><a href="fitness-with-friends.html">Fitness with Friends</a></li>
        <li><a href="couple-fitness-tracker.html">Couple Fitness Tracker</a></li>
        <li><a href="blog.html">Blog &amp; Guides</a></li>
        <li><a href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Launch Web App</a></li>
        <li><a href="index.html#faq">Frequently Asked Questions</a></li>
        <li><a href="about.html">About CaliPartner</a></li>
      </ul></div>
      <div><h4>Legal &amp; Privacy</h4><ul>
        <li><a href="terms.html">Terms and Conditions</a></li>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="refund-policy.html">Refund &amp; Cancellation</a></li>
        <li><a href="community-guidelines.html">Community Guidelines</a></li>
        <li><a href="child-safety.html">Child Safety Standards</a></li>
      </ul></div>
      <div><h4>Support</h4><ul>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="delete-account.html">Delete Account</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>&copy; 2026 ${SITE.legalName}. All rights reserved.</span>
      <span>CaliPartner is a fitness, nutrition and habit-tracking app. It is not a medical service.</span>
    </div>
  </div>
</footer>
${comingSoonModal()}
<script src="js/main.js"></script>
</body>
</html>`;
}

const pageHead = (h, lead) => `<section class="page-head"><div class="wrap"><h1>${h}</h1><p class="lead">${lead}</p></div></section>`;

const cta = `<section class="section tight" id="download"><div class="wrap"><div class="cta">
  <h2>Find your person. Start today.</h2>
  <p class="lead">Solo tracking and free 1-on-1 partner rooms are free forever. Try our web app instantly or check mobile availability.</p>
  ${stores}
  <p style="margin-top:20px"><a class="cta-web-link" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Instant Web App access &rarr; app.calipartner.site</a></p>
</div></div></section>`;

// ---------- Paired Room Card Visual ----------
function ringSvg(a, b) {
  const c1 = 2 * Math.PI * 70, c2 = 2 * Math.PI * 58;
  return `<svg viewBox="0 0 160 160" role="img" aria-label="Your goal, ${a} percent complete. Priya's goal, ${b} percent complete.">
    <circle cx="80" cy="80" r="70" fill="none" stroke="#241E18" stroke-width="10"/>
    <circle cx="80" cy="80" r="58" fill="none" stroke="#241E18" stroke-width="7"/>
    <circle cx="80" cy="80" r="70" fill="none" stroke="#B49AFC" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c1 * a / 100).toFixed(1)} ${c1.toFixed(1)}"/>
    <circle cx="80" cy="80" r="58" fill="none" stroke="#1FBDB6" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c2 * b / 100).toFixed(1)} ${c2.toFixed(1)}"/>
  </svg>`;
}

const meals = (l) => ["Breakfast", "Lunch", "Dinner", "Snacks"].map((m, i) =>
  `<div class="meal"><span>${m}</span><span class="dot ${l[i] ? "fa" : ""}"></span></div>`).join("");

const mealsR = (r) => ["Breakfast", "Lunch", "Dinner", "Snacks"].map((m, i) =>
  `<div class="meal"><span>${m}</span><span class="dot ${r[i] ? "fb" : ""}"></span></div>`).join("");

function phone() {
  return `<div class="phone" role="img" aria-label="CaliPartner Room screen showing two people's day side by side">
  <div class="phone-screen">
    <div class="ph-status"><span>9:41</span><span>5G</span></div>
    <div class="ph-head"><span class="ph-title">Rahul and Priya</span><span class="pill"><b>12</b> day streak</span></div>
    <div class="ph-sub">You've both logged 11 days straight.</div>
    <div class="paired">
      <div class="ring-wrap">${ringSvg(78, 64)}
        <div class="ring-center"><strong>78%</strong><span>1,180 left</span></div>
        <span class="ring-pill">64%</span>
      </div>
      <div class="cols">
        <div class="pcol"><div class="who"><span class="avatar a">R</span>You</div><div class="pct hue-a">78%</div>${meals([1, 1, 1, 0])}</div>
        <div class="nudge"><svg viewBox="0 0 24 24">${I.hand}</svg></div>
        <div class="pcol right"><div class="who"><span class="avatar b">P</span>Priya</div><div class="pct hue-b">64%</div>${mealsR([1, 1, 0, 0])}</div>
      </div>
    </div>
    <div class="seam-label">Percent of each person's own goal. Joined by one seam.</div>
    <div class="ph-tabs"><span>Today</span><span class="on">Room</span><span>+ Log</span><span>Ranks</span><span>Me</span></div>
  </div>
</div>`;
}

const rows = (list) => `<div class="rows">${list.map(([t, p]) => `<div class="row"><h3>${t}</h3><p>${p}</p></div>`).join("")}</div>`;

const V = {
  rooms: `<div class="vis"><div class="vis-title">Invite to Sunday crew</div>
    <div class="vis-input">@priya</div>
    <div class="vis-line"><span class="avatar b">P</span><span class="vis-grow"><b>Priya S.</b><small>@priya.s</small></span><span class="pill">Invite</span></div>
    <div class="vis-line"><span class="avatar a">P</span><span class="vis-grow"><b>Pritam</b><small>@pritam_k</small></span><span class="pill">Invite</span></div>
    <div class="vis-line"><span class="avatar">+</span><span class="vis-grow"><b>Share room link or code</b><small>Guest joins free &bull; Host pays</small></span><span class="pill">Copy</span></div></div>`,
  food: `<div class="vis"><div class="seg"><span>Search</span><span>Scan</span><span>AI Photo</span><span class="on">Recent</span></div>
    <div class="vis-line"><span class="vis-grow"><b>Masala oats</b><small>1 katori, 40 g</small></span><span class="kcal">168 kcal</span><span class="add">+</span></div>
    <div class="vis-line"><span class="vis-grow"><b>Boiled eggs</b><small>2 pieces</small></span><span class="kcal">156 kcal</span><span class="add">+</span></div>
    <div class="vis-line"><span class="vis-grow"><b>Whey protein</b><small>1 scoop, 30 g</small></span><span class="kcal">120 kcal</span><span class="add">+</span></div>
    <div class="vis-line"><span class="vis-grow"><b>Dal tadka</b><small>1 bowl</small></span><span class="kcal">190 kcal</span><span class="add">+</span></div></div>`,
  chat: `<div class="vis"><div class="bubble l">Logged lunch! 45g protein in. Your turn?</div>
    <div class="bubble r">Bench session done! Gym at 6 tomorrow still on?</div>
    <div class="bubble l"><span class="img-ph"></span>Post-workout shake logged</div>
    <div class="bubble sys">Both of you closed today. Day 12 streak locked!</div></div>`,
  workout: `<div class="vis"><div class="vis-title">Bench press <small>Last time: 3 x 8 at 40 kg</small></div>
    <table class="sets"><tr><th>Set</th><th>Reps</th><th>Weight</th></tr><tr><td>1</td><td>8</td><td>40 kg</td></tr><tr><td>2</td><td>8</td><td>42.5 kg</td></tr><tr><td>3</td><td>7</td><td>42.5 kg</td></tr></table>
    <div class="vis-line"><span class="vis-grow"><small>Total workout volume</small></span><b>877 kg</b></div></div>`,
  water: `<div class="vis"><div class="vis-title">Hydration <small>1,750 of 2,500 ml</small></div>
    <div class="bars">${[1, 1, 1, 1, 1, 1, 1, 0].map((x) => `<i class="${x ? "on" : ""}"></i>`).join("")}</div>
    <div class="vis-title" style="margin-top:20px">Steps <small>Apple Health / Health Connect</small></div>
    <div class="big">7,420</div><div class="track"><i style="width:93%"></i></div></div>`,
  chart: `<div class="vis"><div class="chips"><span class="chip">7d</span><span class="chip on">30d</span><span class="chip">90d</span></div>
    <svg viewBox="0 0 300 130" class="spark" role="img" aria-label="Weight trend over 30 days, both members trending toward their own goals"><path d="M0 30 C40 36 70 50 110 62 S190 84 300 98" fill="none" stroke="#B49AFC" stroke-width="2.5" stroke-linecap="round"/><path d="M0 100 C50 92 90 80 140 66 S220 40 300 28" fill="none" stroke="#1FBDB6" stroke-width="2.5" stroke-linecap="round"/><line x1="0" y1="120" x2="300" y2="120" stroke="#3A3228"/></svg>
    <div class="vis-line"><small>Shared progress toward each person's own goal</small></div></div>`,
};

const showcase = [
  ["rooms", "Host rooms for your squads &amp; friends", "Partners, gym buddies or your transformation squad with unlimited members. Invite by @username, link or code. The room host's plan covers the room, and invited members join free."],
  ["food", "Logging that takes seconds", "Search over 70,000 foods (IFCT Indian foods first), barcode scan, AI photo estimate, custom foods and one-tap re-log of recurring meals. Works 100% offline."],
  ["chat", "A private chat for your room", "Send text, cheer each other on, and share photos &amp; videos (Pro). No public feed, no algorithm, and no messages from strangers."],
  ["workout", "Workouts and monthly calendar", "Log strength, cardio and sports with sets, reps, weights and PRs. See all your training days at a glance on your monthly calendar."],
  ["water", "Water, steps and fasting", "Track water with smart reminders, sync steps from Apple Health or Health Connect, and log intermittent fasting windows (16:8, 18:6)."],
  ["chart", "Adaptive progress &amp; growth checks", "Weight moving averages, private transformation photo journey, and weekly AI macro recalculations that prevent plateaus."],
];
const showcaseHtml = showcase.map(([v, t, p], i) => `<div class="feat-row${i % 2 ? " flip" : ""}"><div class="feat-text"><h3>${t}</h3><p>${p}</p></div>${V[v]}</div>`).join("");

// ---------- Structured Data Schemas (JSON-LD) ----------
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.domain}/#organization`,
  name: SITE.name,
  url: `${SITE.domain}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.domain}/assets/favicon.svg`,
  },
  email: SITE.email,
  description: "CaliPartner creates companion-first fitness and habit tracking software designed for accountability partners, friend squads, and couples.",
  sameAs: [
    "https://github.com/ShibajyotiMaity06/Calipartner",
  ],
};

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE.domain}/#software`,
  name: "CaliPartner",
  alternateName: "CaliPartner App",
  url: `${SITE.domain}/`,
  downloadUrl: SITE.appUrl,
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Calorie Counter, Workout Log & Social Accountability Tracker",
  operatingSystem: "Web, Android, iOS",
  softwareRequirements: "Modern web browser (live now); Android and iOS native apps coming soon",
  description: "CaliPartner is a social calorie, macro, workout, and habit tracker built for accountability partners, couples, friend squads, and coaches. Unlike solo trackers such as MyFitnessPal that isolate users with guilt-inducing red numbers, CaliPartner pairs a 70,000+ IFCT Indian & global food database with free 1-on-1 accountability rooms, Host-Pays squad rooms (unlimited members), goal-relative percentage progress rings (so cutting and bulking partners share one screen), monthly workout calendar tracking, and optional Pro AI meal scans, AI Coach chats, AI body avatars, and progress photo journeys.",
  audience: {
    "@type": "PeopleAudience",
    suggestedMinAge: 18,
    audienceType: "Gym partners, couples, friend groups, fitness trainers, and individuals tracking Indian or global nutrition",
  },
  image: `${SITE.domain}/assets/favicon.svg`,
  screenshot: `${SITE.domain}/assets/favicon.svg`,
  author: {
    "@type": "Organization",
    name: SITE.name,
    url: `${SITE.domain}/`,
  },
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    url: `${SITE.domain}/`,
  },
  featureList: [
    "1-on-1 private partner accountability rooms (free forever)",
    "Squad rooms with unlimited members on Pro (Host Pays — invited friends join free)",
    "70,000+ Indian food database (IFCT) & barcode scanner",
    "Goal-relative percentage progress rings (cutting and bulking side by side)",
    "Workout logging with 300+ exercise library and monthly calendar training history",
    "AI Coach chats and AI meal photo recognition with flexible monthly pool",
    "Own Avatar AI body generation matching wardrobe layers",
    "Progress Pictures transformation journey vault with weekly and monthly filters",
    "Water intake and hydration logging with weight-adjusted volume reminders",
    "Step and distance tracking with Apple Health and Health Connect",
    "Intermittent fasting tracker (16:8, 18:6, custom)",
    "150+ macro-balanced recipes and 'Fits My Day' AI collections",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Free Tier (Basic)",
      price: "0",
      priceCurrency: "INR",
      description: "Core daily food, water, steps, workout logging with monthly calendar history, and 1-on-1 accountability partner room free forever.",
    },
    {
      "@type": "Offer",
      name: "Pro Annual Plan (India)",
      price: "999",
      priceCurrency: "INR",
      priceValidUntil: "2027-12-31",
      description: "All-inclusive Pro membership in India for 1 year (₹83/month equivalent) with unlimited squad rooms, AI body avatars, transformation photo vault, AI Coach chats, and AI meal scans. All taxes inclusive.",
    },
    {
      "@type": "Offer",
      name: "Pro 6 Months (India)",
      price: "699",
      priceCurrency: "INR",
      priceValidUntil: "2027-12-31",
      description: "6 months of Pro membership in India (₹117/month equivalent) with all premium squad, AI, and photo vault features. All taxes inclusive.",
    },
    {
      "@type": "Offer",
      name: "Pro 3 Months (India)",
      price: "449",
      priceCurrency: "INR",
      priceValidUntil: "2027-12-31",
      description: "3 months of Pro membership in India (₹150/month equivalent) with all premium squad, AI, and photo vault features. All taxes inclusive.",
    },
    {
      "@type": "Offer",
      name: "Pro Annual Plan (International)",
      price: "49.99",
      priceCurrency: "USD",
      priceValidUntil: "2027-12-31",
      description: "All-inclusive Pro membership internationally for 1 year ($4.17/month equivalent) with all premium squad, AI, and photo vault features.",
    },
    {
      "@type": "Offer",
      name: "Pro 6 Months (International)",
      price: "32.99",
      priceCurrency: "USD",
      priceValidUntil: "2027-12-31",
      description: "6 months of Pro membership internationally ($5.50/month equivalent) with all premium squad, AI, and photo vault features.",
    },
    {
      "@type": "Offer",
      name: "Pro 3 Months (International)",
      price: "18.99",
      priceCurrency: "USD",
      priceValidUntil: "2027-12-31",
      description: "3 months of Pro membership internationally ($6.33/month equivalent) with all premium squad, AI, and photo vault features.",
    },
  ],
};

function makeFaqSchema(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text: a,
      },
    })),
  };
}

const homeFaqs = [
  ["Is CaliPartner free to use?", "Yes. Downloading and using CaliPartner for solo tracking (food diary, water, steps, workout logs, weight trends, and habit streaks) is completely free forever. You also get 1 free hosted room for you and an accountability partner (up to 2 people) at zero cost."],
  ["Are taxes included in Pro pricing?", "Yes! All prices (₹999 for 1 year, ₹699 for 6 months, ₹449 for 3 months in India / $49.99, $32.99, $18.99 internationally) are fully tax-inclusive. We bear the applicable taxes, so you pay strictly the listed price with zero checkout surcharges."],
  ["Why does Pro not have a free trial?", "CaliPartner Pro provides immediate high-compute GPU features like your custom AI body avatar generation, vision food scans, and continuous Claude Haiku coaching. Because these incur real immediate compute costs, Pro is billed immediately upon confirmation with a 7-day web refund window for accidental charges."],
  ["Do both of us need to pay for a room?", "No! CaliPartner uses a Host Pays model. The room creator's Pro tier covers the entire room. If you subscribe to Pro, all your invited partners or friends join and participate completely free with unlimited members."],
  ["What happens if a room host cancels or their plan lapses?", "The room enters a protected 30-day grace period. Streaks, routines, workouts, and chat history are never lost. Any room member can sponsor the room by upgrading their own plan to reactivate it immediately."],
  ["How do monthly AI allowances work?", "Pro users receive flexible monthly pools for AI Coach chats and AI meal scans. Quotas are pooled monthly rather than resetting every 24 hours, meaning you can flexibly use your scans and chats during weekend meal preps or heavy cooking days without hitting daily blockers."],
  ["What are Dynamic Growth Checks?", "Nutrition isn't one-size-fits-all, and calorie needs change as you lose weight or build muscle. Free users can recalculate targets on demand from settings, while Pro users receive active weekly adjustments from their AI Coach. Strict safety floors (1,200 kcal women, 1,500 kcal men) are always preserved."],
  ["Can I use CaliPartner on the web?", "Yes! Our full web application is live at app.calipartner.site. You can sign in and start tracking immediately from any browser on phone, tablet, or laptop."],
];

// ---------- Pages ----------
const pages = {};

// Home Page
pages["index.html"] = layout({
  file: "index.html",
  title: "CaliPartner: Calorie, Workout & Habit Tracker You Share with a Partner",
  desc: "CaliPartner is the accountability fitness app built for two. Pair up in a private room, track food, water, steps and workouts side by side, and stay consistent together.",
  extraHead: `\n<script>(function(){var q=new URLSearchParams(location.search),f=new URLSearchParams(location.hash.slice(1));if(q.has("code")||q.has("error")||f.has("access_token")||f.has("error")){location.replace("${SITE.appUrl}/launch"+location.search+location.hash);}})();</script>`,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      softwareApplicationSchema,
      organizationSchema,
      {
        "@type": "WebSite",
        "@id": `${SITE.domain}/#website`,
        url: `${SITE.domain}/`,
        name: SITE.name,
        description: "CaliPartner: Calorie, Workout & Habit Tracker You Share with a Partner",
        publisher: {
          "@id": `${SITE.domain}/#organization`,
        },
      },
      makeFaqSchema(homeFaqs),
    ],
  },
  body: `
<section class="hero">
  <div class="hero-bg"></div>
  <div class="wrap hero-grid">
    <div>
      <h1>Your day, next to <span class="hue-a">your</span> <span class="hue-b">person's.</span></h1>
      <p class="lead">CaliPartner is a calorie and habit tracker built around one other person. Pair up in a private room, see each other's rings, steps and meals side by side, and stay in it together.</p>
      <div class="hero-cta-group">
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer" id="hero-get-started">
            Get Started Free &rarr;
          </a>
        </div>
        ${stores}
        <div class="hero-note">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg>
          <span>Free 1-on-1 partner rooms included forever &bull; All taxes included on Pro</span>
        </div>
      </div>
    </div>
    ${phone()}
  </div>
</section>

<section class="section tight">
  <div class="wrap">
    <div class="statement">
      <p class="big-quote">Most trackers are built for one person, so most people quit. <span class="hue-apricot">CaliPartner</span> is built for two.</p>
    </div>
    ${rows([
    ["Companionship, not competition", "Everyone is measured against their own goal. A 1,600 kcal cut and a 3,100 kcal bulk can share the same screen and both feel supported."],
    ["One app for your complete routine", "Food diary, water, steps, workouts, weight, focus timer, and private room chat all live in one place. No juggling multiple disjointed apps."],
    ["Private by default", "Calories, meals and weight numbers stay private until you explicitly choose to share them, and you can see exactly what your partner sees."],
  ])}
  </div>
</section>

<section class="section" id="features">
  <div class="wrap">
    <div class="section-head">
      <h2>Everything you need to stay consistent</h2>
      <p class="lead" style="margin-top:14px">Fast offline logging for you, a shared live view for the two of you.</p>
    </div>
    ${showcaseHtml}
    <p style="margin-top:40px"><a class="btn btn-ghost" href="features.html" id="home-all-features">Explore all features &amp; full specs &rarr;</a></p>
  </div>
</section>

<!-- Breakthrough Feature: Dynamic Growth Checks -->
<section class="section">
  <div class="wrap split">
    <div>
      <div class="pill" style="margin-bottom:14px"><b>New</b> Macro Recalculation Engine</div>
      <h2>Goals change as you progress. Your targets should too.</h2>
      <p class="lead" style="margin-top:14px">As you lose body fat or gain muscle, your Total Daily Energy Expenditure (TDEE) and metabolism shift. CaliPartner provides scheduled, proactive growth reviews so you never hit an unexplained plateau.</p>
      <ul class="checks">
        <li><span><b>Free Tier: On-Demand Manual Recalculation.</b> Re-trigger baseline calorie and macro target calculations anytime from settings based on your updated weight.</span></li>
        <li><span><b>Pro Plan: Weekly AI Coach Review (7 Days).</b> The AI Coach checks your 7-day rolling weight average, workout volume, and adherence to recommend refined macro distributions.</span></li>
        <li><span><b>Strict Safety Floors Enforced.</b> Calorie minimums (1,200 kcal women, 1,500 kcal men) and weekly rate caps (1% body weight/week) are never compromised.</span></li>
      </ul>
    </div>
    <div class="card" style="padding:28px">
      <div class="info-card" style="background:var(--s2);margin-bottom:18px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
          ${icon("calc", "iris")}
          <h3 style="margin:0;font-size:18px">Weekly AI Growth Check</h3>
        </div>
        <p style="font-size:14px;color:var(--text-mid)">Current weight: <strong>72.4 kg</strong> (&minus;0.5 kg this week)</p>
        <p style="font-size:14px;color:var(--text-mid)">Updated target: <strong class="hue-apricot">1,820 kcal</strong> &bull; 140g P &bull; 190g C &bull; 55g F</p>
      </div>
      <div class="info-card" style="background:var(--s2)">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
          ${icon("sparkle", "teal")}
          <h3 style="margin:0;font-size:18px">AI Coach Insight</h3>
        </div>
        <p style="font-size:14px;color:var(--text-mid)">&ldquo;Your workout volume increased by 14% this week. Let's shift 15g from fats to carbs on training days to fuel recovery.&rdquo;</p>
      </div>
    </div>
  </div>
</section>

<!-- Room Sponsorship Model -->
<section class="section">
  <div class="wrap split flip">
    <div class="card" style="padding:28px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        ${icon("users", "iris")}
        <div>
          <h3 style="margin:0">Room Sponsorship</h3>
          <small style="color:var(--apricot)">Host Pays &bull; Members Join Free</small>
        </div>
      </div>
      <p style="font-size:14.5px;color:var(--text-mid);line-height:1.6">The room creator's tier covers the entire room. Your partner, gym buddies, or friend squad don't need a paid subscription to experience shared accountability, chats, focus sessions, and leaderboards.</p>
      <div style="margin-top:20px;padding:14px;background:var(--s2);border-radius:var(--radius-control);border:1px solid var(--hairline)">
        <div style="font-size:13px;color:var(--text-mid)">Free Tier: <strong>1-on-1 Partner Room (2 People)</strong></div>
        <div style="font-size:13px;color:var(--text-mid);margin-top:6px">Pro Plan: <strong>Host Rooms with Squads &amp; Friends &bull; Unlimited Members</strong></div>
      </div>
    </div>
    <div>
      <h2>Host pays. Your people progress together.</h2>
      <p class="lead" style="margin-top:14px">No more asking your partner or friends to subscribe just to train with you. Free users get a dedicated 1-on-1 pair room forever, while Pro hosts can sponsor rooms for their entire squad with unlimited members.</p>
      <ul class="checks">
        <li><span><b>Free pair room included forever</b> for you and your accountability partner.</span></li>
        <li><span><b>Guests join any paid room free</b> with full access to shared features.</span></li>
        <li><span><b>30-day grace protection:</b> If a host lapses, the room pauses with all streaks and history preserved until someone sponsors it.</span></li>
      </ul>
    </div>
  </div>
</section>

<!-- Pricing Teaser Section -->
<section class="section" id="pricing-teaser">
  <div class="wrap">
    <div class="section-head center">
      <h2>Transparent tiers for every journey</h2>
      <p class="lead" style="margin-top:14px">Solo logging and 1-on-1 partner rooms are free forever. Upgrade to Pro for unlimited squads, AI avatar generation, and daily AI coaching.</p>
    </div>

    <!-- Billing Cycle Controls -->
    <div class="pricing-controls">
      <div class="toggle-group" role="group" aria-label="Billing cadence selection">
        <button class="toggle-btn js-bill-btn" data-billing="quarterly" type="button">3 Months</button>
        <button class="toggle-btn js-bill-btn" data-billing="semiannual" type="button">6 Months <span class="badge-save">Save ~40%</span></button>
        <button class="toggle-btn js-bill-btn active" data-billing="annual" type="button">1 Year <span class="badge-save">Save ~58% (Best Value)</span></button>
      </div>
    </div>

    <!-- 2 Tier Cards -->
    <div class="plans-2">
      <!-- Free Card -->
      <div class="plan-card">
        <div class="plan-header">
          <div class="plan-name">Free (Basic)</div>
          <div class="plan-position">Core daily tracking and free 1-on-1 accountability</div>
          <div class="plan-price-wrap">
            <span class="plan-price" id="price-free">&#8377;0</span>
            <span class="plan-period">forever</span>
          </div>
          <div class="plan-equiv">Free forever for solo &amp; pairs</div>
          <div class="plan-trial-badge no-trial">Free Forever</div>
        </div>
        <ul class="plan-features">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>1 hosted pair room</strong> (up to 2 people)</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Free 1-on-1 partner room</strong> included forever</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Food, water, steps, workouts &amp; weight trends</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>70k+ Indian food database &amp; barcode scan</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Standard avatar base &amp; wardrobe custom styling</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Workout logging</strong> with monthly calendar view</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Send &amp; read room text chat</strong> &amp; cheer nudges</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>On-demand manual macro recalculation</span></li>
        </ul>
        <a class="btn btn-ghost" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Get Started Free</a>
      </div>

      <!-- Pro Card -->
      <div class="plan-card pro featured">
        <div class="plan-pill pro-pill">All-Inclusive Pro &bull; Taxes Included</div>
        <div class="plan-header">
          <div class="plan-name">Pro Plan</div>
          <div class="plan-position">Host unlimited squads, generate your AI avatar &amp; personal coaching</div>
          <div class="plan-price-wrap">
            <span class="plan-price" id="price-pro">&#8377;999</span>
            <span class="plan-period" id="period-pro">/ year</span>
          </div>
          <div class="plan-equiv" id="equiv-pro">&#8377;83 / month &bull; Best Value (Save ~58%)</div>
          <div class="plan-trial-badge">All taxes included — no extra surcharges</div>
        </div>
        <ul class="plan-features">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Host and create rooms with your squads &amp; friends</strong> — unlimited members</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Host pays:</strong> all invited members join &amp; participate 100% free</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Exclusive:</strong> Generate your own AI Body Avatar from your photo</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Exclusive:</strong> Progress Pictures weekly &amp; monthly transformation journey</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>AI Coach chats &amp; AI meal scans</strong> — flexible monthly pool</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Weekly AI Growth Reviews (7d)</strong> &amp; metabolic macro recalculations</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>150+ Recipe library</strong> &amp; &ldquo;Fits My Day&rdquo; AI collections</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Room photo &amp; video sharing, live focus rooms &amp; seasonal challenges</span></li>
        </ul>
        <a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Upgrade to Pro &rarr;</a>
      </div>
    </div>

    <p style="text-align:center;margin-top:36px">
      <a class="btn btn-ghost" href="pricing.html">Compare all 45+ features across tiers &rarr;</a>
    </p>
  </div>
</section>

<!-- FAQ Section -->
<section class="section" id="faq">
  <div class="wrap">
    <div class="section-head center"><h2>Questions, answered</h2></div>
    <div class="faq">
      <details><summary>Is CaliPartner free to use?</summary><p>Yes. Downloading and using CaliPartner for solo tracking (food diary, water, steps, workout logs, weight trends, and habit streaks) is completely free forever. You also get 1 free hosted room for you and an accountability partner (up to 2 people) at zero cost.</p></details>
      <details><summary>Are taxes included in Pro pricing?</summary><p>Yes! All prices (&#8377;999 for 1 year, &#8377;699 for 6 months, &#8377;449 for 3 months in India / $49.99, $32.99, $18.99 internationally) are fully tax-inclusive. We bear the applicable taxes, so you pay strictly the listed price with zero checkout surcharges.</p></details>
      <details><summary>Why does Pro not have a free trial?</summary><p>CaliPartner Pro provides immediate high-compute GPU features like your custom AI body avatar generation, vision food scans, and continuous Claude Haiku coaching. Because these incur real immediate compute costs, Pro is billed immediately upon confirmation with a 7-day web refund window for accidental charges.</p></details>
      <details><summary>Do both of us need to pay for a room?</summary><p>No! CaliPartner uses a <strong>Host Pays</strong> model. The room creator's Pro tier covers the entire room. If you subscribe to Pro, all your invited partners or friends join and participate completely free with unlimited members.</p></details>
      <details><summary>What happens if a room host cancels or their plan lapses?</summary><p>The room enters a protected <strong>30-day grace period</strong>. Streaks, routines, workouts, and chat history are never lost. Any room member can sponsor the room by upgrading their own plan to reactivate it immediately.</p></details>
      <details><summary>How do monthly AI allowances work?</summary><p>Pro users receive flexible monthly pools for AI Coach chats and AI meal scans. Quotas are pooled monthly rather than resetting every 24 hours, meaning you can flexibly use your scans and chats during weekend meal preps or heavy cooking days without hitting daily blockers.</p></details>
      <details><summary>What are Dynamic Growth Checks?</summary><p>Nutrition isn't one-size-fits-all, and calorie needs change as you lose weight or build muscle. Free users can recalculate targets on demand from settings, while Pro users receive active weekly adjustments from their AI Coach. Strict safety floors (1,200 kcal women, 1,500 kcal men) are always preserved.</p></details>
      <details><summary>Can I use CaliPartner on the web?</summary><p>Yes! Our full web application is live at <a href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">app.calipartner.site</a>. You can sign in and start tracking immediately from any browser on phone, tablet, or laptop.</p></details>
    </div>
  </div>
</section>
${cta}`,
});

// Features Page
pages["features.html"] = layout({
  file: "features.html",
  title: "Features & Specifications | CaliPartner",
  desc: "Explore complete CaliPartner features: food diary, Indian nutrition database, partner rooms, workout logging, calendar indicators, AI avatars, dynamic macro recalculation, AI coaching, and privacy.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      softwareApplicationSchema,
      {
        "@type": "WebPage",
        "@id": `${SITE.domain}/features.html#webpage`,
        url: `${SITE.domain}/features.html`,
        name: "Features & Specifications | CaliPartner",
        description: "Explore complete CaliPartner features: food diary, Indian nutrition database, partner rooms, workout logging, calendar indicators, AI avatars, dynamic macro recalculation, AI coaching, and privacy.",
        mainEntity: {
          "@id": `${SITE.domain}/#software`,
        },
      },
    ],
  },
  body: `${pageHead("Built for two. Engineered for consistency.", "Food, water, steps, workouts, progress and AI coaching, with a shared accountability room at the center.")}

<section class="section tight"><div class="wrap">
  <!-- 4 Pillars TOC -->
  <nav class="toc" aria-label="Feature sections">
    <a href="#core-tracking">1. Core Tracking &amp; Daily Diary</a>
    <a href="#social-rooms">2. Social, Accountability &amp; Rooms</a>
    <a href="#nutrition-wellness">3. Nutrition, Wellness &amp; Transformation</a>
    <a href="#ai-coaching">4. AI Intelligence &amp; Coaching</a>
  </nav>

  <div class="spec">
    <!-- Pillar 1 -->
    <div class="spec-row" id="core-tracking">
      <div class="spec-head">
        <h2>1. Core Tracking &amp; Daily Diary</h2>
        <p>100% offline-first logging with Indian foods first and transparent formulas.</p>
      </div>
      <ul class="spec-list">
        <li><strong>5 Meal Slots:</strong> Breakfast, Lunch, Dinner, Snacks, and Extra.</li>
        <li><strong>70,000+ Nutrition Database:</strong> Indian foods (IFCT) prioritized alongside global staples.</li>
        <li><strong>Barcode Scanner:</strong> Fast camera and image gallery barcode recognition.</li>
        <li><strong>Custom Foods &amp; My Meals:</strong> Save personal recipes and repeat meals in one tap.</li>
        <li><strong>Safety Floors:</strong> Hard floors (1,200 kcal women, 1,500 kcal men) strictly enforced.</li>
        <li><strong>Water Logging:</strong> Quick-add with smart volume reminders based on weight.</li>
        <li><strong>Steps &amp; Distance:</strong> Seamless integration with Apple Health and Health Connect.</li>
        <li><strong>GPS Activity Tracking:</strong> Live route, distance, and pace for walks, runs, and rides.</li>
        <li><strong>Workout Logging:</strong> Catalog of 300+ exercises, sets, reps, and volume history.</li>
        <li><strong>Workout Calendar:</strong> Track and view your complete workout history across a monthly calendar view.</li>
        <li><strong>Weight Tracking &amp; Trends:</strong> 7-day moving averages that smooth out water retention.</li>
        <li><strong>Personal Focus Timer:</strong> Stopwatch &amp; pomodoro timer for focused study/work blocks.</li>
        <li><strong>Reliable Logging:</strong> Fast tracking that never hangs or requires an active connection.</li>
      </ul>
    </div>

    <!-- Pillar 2 -->
    <div class="spec-row" id="social-rooms">
      <div class="spec-head">
        <h2>2. Social, Accountability &amp; Rooms</h2>
        <p>A private room where you and your people stay in it together without toxic competition.</p>
      </div>
      <ul class="spec-list">
        <li><strong>Room Capacity:</strong> Free: 2 people (1-on-1 pair room) | Pro: unlimited members for your squads &amp; friends.</li>
        <li><strong>Room Sponsorship Model:</strong> Host pays, invited members join and participate 100% free.</li>
        <li><strong>Free 1-on-1 Partner Room:</strong> Included free forever on all accounts.</li>
        <li><strong>Two Halves, One Seam:</strong> You on the left, your partner on the right.</li>
        <li><strong>Percent, Not Calories:</strong> Comparisons based on % of individual goal achieved.</li>
        <li><strong>Identity Hues:</strong> Iris (Person A) and Teal (Person B)—never green for winning or red for losing.</li>
        <li><strong>Room Text Chat:</strong> Full send &amp; read messaging, cheer nudges, and workout logs included free for all rooms.</li>
        <li><strong>Room Media Sharing:</strong> Share photos and workout videos (Pro exclusive).</li>
        <li><strong>Live Shared Focus Sessions:</strong> Study or work simultaneously with peers.</li>
        <li><strong>Room-Only Leaderboard:</strong> Filtered cohort ranks for just your room members.</li>
        <li><strong>Pair &amp; Seasonal Challenges:</strong> 1, 7, and 30-day challenges (Winter Arc, etc.).</li>
        <li><strong>Partner Finder:</strong> Deterministic matching engine (gender, goal, age band).</li>
      </ul>
    </div>

    <!-- Pillar 3 -->
    <div class="spec-row" id="nutrition-wellness">
      <div class="spec-head">
        <h2>3. Nutrition, Wellness &amp; Transformation</h2>
        <p>Custom AI body avatars, private transformation journeys, recipes, and intermittent fasting.</p>
      </div>
      <ul class="spec-list">
        <li><strong>Exclusive: &ldquo;Own Avatar&rdquo; AI Body Generation (Pro):</strong> Upload your photo to generate your custom AI body avatar matching standard dimensions and all wardrobe layers.</li>
        <li><strong>Exclusive: Progress Pictures Journey Modal (Pro):</strong> Encrypted photo vault with chronological cards, Weekly / Monthly / All filters, and side-by-side comparison with weight/time delta.</li>
        <li><strong>Recipe Library:</strong> 10 starter recipes on Free; 150+ macro-balanced recipes on Pro.</li>
        <li><strong>&ldquo;Fits My Day&rdquo; AI Collections:</strong> Smart recipes that hit your remaining daily macros (Pro).</li>
        <li><strong>Fasting Tracker:</strong> 16:8, 18:6, and custom intermittent fasting timers with notifications.</li>
        <li><strong>Advanced Micronutrients:</strong> Fibre, saturated fat, sodium, cholesterol, and sugar tracking.</li>
        <li><strong>Meal Planner &amp; Auto Grocery:</strong> Plan week-long splits and auto-compile shopping lists.</li>
        <li><strong>Workout Routines:</strong> Save multi-day split programs with exercise progressions.</li>
        <li><strong>Auto Rest Timer &amp; PRs:</strong> Countdown rest intervals and automated 1RM / PR tracking.</li>
        <li><strong>Full Data Export:</strong> Export your full nutrition, workout, and biometric data to JSON/CSV.</li>
      </ul>
    </div>

    <!-- Pillar 4 -->
    <div class="spec-row" id="ai-coaching">
      <div class="spec-head">
        <h2>4. AI Intelligence &amp; Coaching</h2>
        <p>Flexible monthly pools, context-aware nutrition coaching, and automated metabolic recalculation.</p>
      </div>
      <ul class="spec-list">
        <li><strong>Personal AI Coach:</strong> Context-aware Claude Haiku coach for advice, meal ideas, and training questions (flexible monthly pool).</li>
        <li><strong>AI Photo Food Logging:</strong> Snap a photo to estimate multi-item portions and macro breakdowns (flexible monthly pool).</li>
        <li><strong>Flexible Monthly Allowances:</strong> No rigid daily lockouts; use your quota flexibly whenever needed.</li>
        <li><strong>Chat-to-Log:</strong> Type &ldquo;I ate 2 boiled eggs and toast with chai&rdquo; to auto-log instantly.</li>
        <li><strong>On-Demand Manual Recalculation:</strong> Adjust your targets anytime on Free based on scale weight.</li>
        <li><strong>Weekly AI Growth Review:</strong> 7-day rolling adherence and metabolic review on Pro.</li>
        <li><strong>Weekly AI Progress Summary:</strong> Deep-dive metabolic and consistency analysis every Sunday.</li>
        <li><strong>Priority Support Queue:</strong> Direct fast-track customer support for Pro members.</li>
      </ul>
    </div>
  </div>
</div></section>

<section class="section tight"><div class="wrap"><div class="section-head"><h2>See it in action</h2></div>${showcaseHtml}</div></section>
${cta}`,
});

// Pricing Page
pages["pricing.html"] = layout({
  file: "pricing.html",
  title: "Plans, Features and Pricing | CaliPartner",
  desc: "Official CaliPartner pricing: Free Basic tier with 1-on-1 partner room, and Pro Plan with unlimited squads, AI avatars, progress journeys, and AI coaching. All taxes inclusive.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.domain}/pricing.html#webpage`,
        url: `${SITE.domain}/pricing.html`,
        name: "Plans, Features and Pricing | CaliPartner",
        description: "Official CaliPartner pricing: Free Basic tier with 1-on-1 partner room, and Pro Plan with unlimited squads, AI avatars, progress journeys, and AI coaching. All taxes inclusive.",
        mainEntity: {
          "@type": "OfferCatalog",
          name: "CaliPartner Subscription Tiers",
          itemListElement: softwareApplicationSchema.offers,
        },
      },
    ],
  },
  body: `${pageHead("Plans, Features &amp; Pricing", "Solo logging and 1-on-1 partner rooms are free forever. Upgrade to Pro for unlimited squads, AI avatar body generation, progress pictures transformation journey, and daily AI coaching.")}

<section class="section tight"><div class="wrap">
  <!-- Billing Cycle Controls -->
  <div class="pricing-controls">
    <div class="toggle-group" role="group" aria-label="Billing cadence selection">
      <button class="toggle-btn js-bill-btn" data-billing="quarterly" type="button">3 Months</button>
      <button class="toggle-btn js-bill-btn" data-billing="semiannual" type="button">6 Months <span class="badge-save">Save ~40%</span></button>
      <button class="toggle-btn js-bill-btn active" data-billing="annual" type="button">1 Year <span class="badge-save">Save ~58% (Best Value)</span></button>
    </div>
  </div>

  <!-- 2 Tier Cards -->
  <div class="plans-2">
    <!-- Free Card -->
    <div class="plan-card">
      <div class="plan-header">
        <div class="plan-name">Free (Basic)</div>
        <div class="plan-position">Core daily tracking and free 1-on-1 accountability</div>
        <div class="plan-price-wrap">
          <span class="plan-price" id="price-free">&#8377;0</span>
          <span class="plan-period">forever</span>
        </div>
        <div class="plan-equiv">Free forever for solo &amp; pairs</div>
        <div class="plan-trial-badge no-trial">Free Forever</div>
      </div>
      <ul class="plan-features">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>1 hosted pair room</strong> (up to 2 people)</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Free 1-on-1 partner room</strong> included forever</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Food, water, steps, workouts &amp; weight trends</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>70k+ Indian food database &amp; barcode scanner</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Standard avatar base &amp; wardrobe custom styling</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Workout logging</strong> with monthly calendar view</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Send &amp; read room text chat</strong> &amp; cheer nudges</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Basic room nutrition sharing (cals, protein, carbs)</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>On-demand manual macro recalculation</span></li>
      </ul>
      <a class="btn btn-ghost" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Get Started Free</a>
    </div>

    <!-- Pro Card -->
    <div class="plan-card pro featured">
      <div class="plan-pill pro-pill">All-Inclusive Pro &bull; Taxes Included</div>
      <div class="plan-header">
        <div class="plan-name">Pro Plan</div>
        <div class="plan-position">Host unlimited squads, generate your AI avatar &amp; personal coaching</div>
        <div class="plan-price-wrap">
          <span class="plan-price" id="price-pro">&#8377;999</span>
          <span class="plan-period" id="period-pro">/ year</span>
        </div>
        <div class="plan-equiv" id="equiv-pro">&#8377;83 / month &bull; Best Value (Save ~58%)</div>
        <div class="plan-trial-badge">All taxes included — no extra surcharges</div>
      </div>
      <ul class="plan-features">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Host and create rooms with your squads &amp; friends</strong> — unlimited members</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Host pays:</strong> all invited members join &amp; participate 100% free</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Exclusive:</strong> Generate your own AI Body Avatar from your photo</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Exclusive:</strong> Progress Pictures weekly &amp; monthly transformation journey</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>AI Coach chats &amp; AI meal scans</strong> — flexible monthly pool</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>Weekly AI Growth Reviews (7d)</strong> &amp; metabolic macro recalculations</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span><strong>150+ Recipe library</strong> &amp; &ldquo;Fits My Day&rdquo; AI collections</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Room photo &amp; video sharing, live focus rooms &amp; seasonal challenges</span></li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">${I.check}</svg><span>Priority customer support queue</span></li>
      </ul>
      <a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Upgrade to Pro &rarr;</a>
    </div>
  </div>

  <p class="muted" style="text-align:center;margin-top:24px">
    All prices are tax-inclusive. We bear the applicable taxes with zero checkout surcharges. Payments processed securely via Dodo Payments (Web) &amp; Google Play / App Store (Mobile).
  </p>
</div></section>

<!-- Dynamic Growth Checks Matrix -->
<section class="section"><div class="wrap">
  <div class="section-head">
    <h2>Dynamic Growth Checks &amp; Macro Recalculation</h2>
    <p class="lead" style="margin-top:14px">Nutrition goals are not static. As you drop fat or build muscle, your TDEE shifts. CaliPartner ensures you never hit a wall.</p>
  </div>
  <div class="compare-wrap">
    <table class="compare">
      <thead>
        <tr><th>Plan Tier</th><th>Recalculation Cadence</th><th>How It Works</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Free (Basic)</strong></td>
          <td>On-Demand (Manual)</td>
          <td>Re-trigger the onboarding calculator from settings at any time based on updated scale weight.</td>
        </tr>
        <tr>
          <td><strong>Pro Plan</strong></td>
          <td class="y"><strong>Every Week (7 Days)</strong></td>
          <td>The AI Coach actively reviews rolling 7-day weights, workout volume, and adherence, recommending micro calorie and macro refinements to prevent plateaus.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="callout amber" style="margin-top:20px">
    <strong>Safety Enforcement:</strong> In both Free and Pro, calorie floors (1,200 kcal women, 1,500 kcal men) and weekly rate caps (maximum 1% body weight per week) remain strictly enforced.
  </div>
</div></section>

<!-- Screenshot-Style Feature Comparison Table -->
<section class="section"><div class="wrap">
  <div class="feature-compare-card">
    <div class="feature-compare-head">
      <h3>Enhance your training experience</h3>
      <p>Choose the level of accountability and intelligence that powers your transformation.</p>
    </div>

    <div class="compare-list">
      <div class="compare-row head">
        <span>Feature</span>
        <span class="col-center">FREE</span>
        <span class="col-center col-pro">PRO</span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Track food, water, steps, workouts &amp; weight</strong>
          <span>Complete daily logging for meals, hydration, workouts &amp; weight trends</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>70,000+ Indian food database &amp; barcode scanner</strong>
          <span>IFCT regional dishes, custom foods &amp; quick re-log</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Free 1-on-1 accountability partner room</strong>
          <span>Dedicated pair room for you and your workout partner</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Standard avatar base &amp; custom styling</strong>
          <span>Full wardrobe layering, hairstyles, accessories &amp; gear</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Workout logging &amp; 300+ exercise catalog</strong>
          <span>Sets, reps, weights, rest timers and personal records (PRs)</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Host squad rooms with unlimited members</strong>
          <span>Create rooms for your friend group, clients, or gym squad</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Room Sponsorship: invited members join free</strong>
          <span>Host covers the room — your friends never have to pay</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Own Avatar: Generate AI Body from photo</strong>
          <span>Custom AI body avatar matching standard wardrobe dimensions</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Progress Pictures Transformation Journey</strong>
          <span>Chronological vault, weekly/monthly filters &amp; side-by-side delta</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Workout calendar &amp; training history</strong>
          <span>View all your logged workouts across the entire month at a glance</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Send &amp; read room text chat</strong>
          <span>Full private communication, cheers, and workout logs</span>
        </div>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>AI Coach chats</strong>
          <span>Context-aware personal coach &bull; flexible monthly pool, no daily blockers</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>AI meal scans</strong>
          <span>Instant multi-dish portions &amp; macro breakdown from food photos</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Chat-to-Log natural language food input</strong>
          <span>&ldquo;I ate 2 boiled eggs and toast with chai&rdquo; logged instantly</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Weekly AI Growth Reviews &amp; macro recalculation</strong>
          <span>7-day rolling adherence &amp; metabolic analysis preventing plateaus</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Room photo &amp; video sharing</strong>
          <span>Share meal snapshots, form check videos &amp; progress</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Live synchronized focus sessions &amp; pair challenges</strong>
          <span>Co-working pomodoro timer and seasonal challenges (Winter Arc)</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>150+ Recipe library &amp; &ldquo;Fits My Day&rdquo; AI collections</strong>
          <span>Smart recipes matching your exact remaining macro split</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>

      <div class="compare-row">
        <div class="col-feature">
          <strong>Priority customer support queue</strong>
          <span>Direct fast-track support for your account &amp; sync</span>
        </div>
        <span class="col-center"><span class="tick-no"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span></span>
        <span class="col-center"><span class="tick-yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">${I.check}</svg></span></span>
      </div>
    </div>

    <div class="compare-footer-note">and much more to come!</div>

    <div class="compare-actions">
      <a class="btn btn-ghost" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Get Started Free</a>
      <a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Upgrade to Pro &rarr;</a>
    </div>
  </div>
</div></section>

<!-- Billing Rules & Key Architecture -->
<section class="section tight"><div class="wrap">
  <div class="section-head"><h2>Key Billing &amp; Architectural Rules</h2></div>
  ${rows([
    ["Room Sponsorship Model", "The room host's Pro plan covers the entire room. Invited friends, gym partners, or coaching clients join and participate 100% free with unlimited members. If a host lapses, the room enters a 30-day protected grace state where any member can upgrade to sponsor it."],
    ["All Taxes Inclusive", "All CaliPartner Pro prices (&#8377;999 for 1 year, &#8377;699 for 6 months, &#8377;449 for 3 months in India / $49.99, $32.99, $18.99 internationally) are 100% tax-inclusive. We bear the applicable taxes, so you pay strictly the listed price with zero checkout surcharges."],
    ["Pro Immediate Billing & 7-Day Web Window", "Pro features immediate high-compute GPU usage (AI body avatar generation, vision food scans, continuous Claude Haiku coaching). Subscriptions are billed immediately upon confirmation, with a 7-day refund window for web purchases."],
    ["Flexible Monthly AI Pools", "Quotas for AI Coach chats and AI meal scans are pooled monthly rather than expiring every 24 hours. Use them flexibly during weekend meal preps or heavy training days without daily blockers."],
  ])}
</div></section>
${cta}`,
});

// Dedicated Landing Page: /calorie-tracker
const calorieTrackerFaqs = [
  ["How does CaliPartner track Indian home-cooked meals accurately?", "CaliPartner puts the Indian Food Composition Tables (IFCT) and 70,000+ regional dishes first, letting you search dal, sabzi, roti, idli, poha, or paneer by standard katori, piece, or gram portions, save custom household recipes once, and re-log repeat meals in one tap."],
  ["What makes CaliPartner different from MyFitnessPal?", "Unlike MyFitnessPal, which isolates solo users behind paywalled barcode scanners and harsh red over-target warnings, CaliPartner includes barcode scanning and Indian food search free, adds a free 1-on-1 accountability room, and measures progress as a percentage of your personal goal rather than punitive red numbers."],
  ["Can I log meals using photos or plain text?", "Yes. On Pro, you can snap a food photo for AI multi-dish portion estimation or type natural language in Chat-to-Log (for example, '2 boiled eggs, brown toast, and masala chai') using flexible monthly pools rather than rigid daily caps."],
  ["Is CaliPartner safe for daily calorie tracking?", "Yes. CaliPartner enforces hard calorie safety floors (1,200 kcal for women, 1,500 kcal for men) and caps target weekly weight-loss rates at 1% of body weight per week so nobody can gamify undereating."],
];

pages["calorie-tracker.html"] = layout({
  file: "calorie-tracker.html",
  title: "Calorie & Macro Tracking App for Indian & Global Meals | CaliPartner",
  desc: "Track calories and macros for Indian home-cooked food and global meals without app shame. Compare CaliPartner with MyFitnessPal and start free.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.domain}/calorie-tracker.html#webpage`,
        url: `${SITE.domain}/calorie-tracker.html`,
        name: "Calorie & Macro Tracking App for Indian & Global Meals | CaliPartner",
        description: "Track calories and macros for Indian home-cooked food and global meals without app shame.",
        mainEntity: { "@id": `${SITE.domain}/#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "CaliPartner", item: `${SITE.domain}/` },
          { "@type": "ListItem", position: 2, name: "Calorie Tracker", item: `${SITE.domain}/calorie-tracker.html` },
        ],
      },
      makeFaqSchema(calorieTrackerFaqs),
    ],
  },
  body: `${pageHead("A calorie tracker built for real kitchens, not spreadsheets.", "Log roti, dal, sabzi, restaurant meals, and packaged foods in seconds—without guilt-inducing red numbers or paywalled barcode scanners.")}

<section class="section tight"><div class="wrap">
  <div class="grid grid-2">
    <div class="card">
      <h3>70,000+ IFCT Indian &amp; Global Foods</h3>
      <p class="muted" style="margin-top:8px">Search regional staples first with sensible katori, cup, spoon, and gram servings instead of digging through broken user-submitted duplicates.</p>
    </div>
    <div class="card">
      <h3>Free Barcode Scanner &amp; My Meals</h3>
      <p class="muted" style="margin-top:8px">Scan packaged groceries at no cost, build household recipes once, and re-log your go-to breakfast or tiffin in one tap.</p>
    </div>
    <div class="card">
      <h3>AI Meal Scans &amp; Chat-to-Log (Pro)</h3>
      <p class="muted" style="margin-top:8px">Snap a thali or dining-out plate for instant macro estimates, or type what you ate in plain language—powered by flexible monthly pools with no daily lockouts.</p>
    </div>
    <div class="card">
      <h3>Adaptive Macro Recalculations</h3>
      <p class="muted" style="margin-top:8px">Recalculate targets manually anytime on Free, or let the Pro AI Coach review 7-day rolling weight trends and adherence to prevent plateaus.</p>
    </div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head">
    <h2>How CaliPartner differs from MyFitnessPal</h2>
    <p class="lead" style="margin-top:14px">Legacy calorie counters treat nutrition as a lonely spreadsheet. CaliPartner combines fast nutrition logging with supportive partner accountability.</p>
  </div>
  <div class="compare-wrap">
    <table class="compare">
      <thead>
        <tr><th>Capability</th><th>Traditional Solo Trackers (e.g. MyFitnessPal)</th><th class="y">CaliPartner</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Indian Home Food Database</strong></td><td>Inconsistent crowd-sourced entries</td><td class="y">IFCT Indian database prioritized across 70,000+ foods</td></tr>
        <tr><td><strong>Barcode Scanning</strong></td><td>Often locked behind paid tiers</td><td class="y">Included Free forever</td></tr>
        <tr><td><strong>Accountability Partner Room</strong></td><td>Solo diary only</td><td class="y">Free 1-on-1 partner room + Pro unlimited squads</td></tr>
        <tr><td><strong>Design Psychology</strong></td><td>Harsh red numbers when slightly over target</td><td class="y">Calm Iris &amp; Teal percentage rings with zero shame</td></tr>
        <tr><td><strong>Safety Guardrails</strong></td><td>Minimal enforcement</td><td class="y">Hard 1,200 / 1,500 kcal floors &amp; 1%/week rate caps</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:24px"><a class="btn btn-ghost" href="features.html">Explore full tracking specifications &rarr;</a> <a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer" style="margin-left:10px">Start Tracking Free &rarr;</a></p>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head center"><h2>Calorie tracking questions</h2></div>
  <div class="faq">
    ${calorieTrackerFaqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
</div></section>
${cta}`,
});

// Dedicated Landing Page: /fitness-with-friends
const friendsFaqs = [
  ["Do all of my friends have to pay to join a squad room?", "No. CaliPartner uses a Host Pays sponsorship model. When one person upgrades to Pro, they can create squad rooms with unlimited members and every invited friend joins and participates 100% free."],
  ["How can friends with different fitness goals compare progress fairly?", "Raw calories never make a fair comparison—someone cutting at 1,650 kcal and someone bulking at 3,100 kcal have totally different targets. CaliPartner measures everyone by percentage of their own daily goal achieved."],
  ["What can a friend group track together inside a room?", "Squads share daily ring progress, workout check-ins, monthly calendar training streaks, private room text chat, cheer nudges, photo/video form checks (Pro), synchronized focus timers, and 1, 7, or 30-day seasonal challenges."],
  ["Is my exact body weight visible to the whole friend group?", "No. Weight numbers, individual food entries, and exact calorie counts remain private by default until you explicitly choose what each person or room can see."],
];

pages["fitness-with-friends.html"] = layout({
  file: "fitness-with-friends.html",
  title: "Fitness App for Friends & Workout Squads | CaliPartner",
  desc: "Stay consistent with your gym buddies and friend group. Shared squad rooms, percent-based progress rings, challenges, and Host Pays pricing.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.domain}/fitness-with-friends.html#webpage`,
        url: `${SITE.domain}/fitness-with-friends.html`,
        name: "Fitness App for Friends & Workout Squads | CaliPartner",
        description: "Stay consistent with your gym buddies and friend group using shared rooms and goal-relative progress.",
        mainEntity: { "@id": `${SITE.domain}/#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "CaliPartner", item: `${SITE.domain}/` },
          { "@type": "ListItem", position: 2, name: "Fitness with Friends", item: `${SITE.domain}/fitness-with-friends.html` },
        ],
      },
      makeFaqSchema(friendsFaqs),
    ],
  },
  body: `${pageHead("Fitness is easier with your squad.", "Replace messy WhatsApp check-in groups with a private room built for gym buddies, college roommates, and seasonal challenges.")}

<section class="section tight"><div class="wrap">
  ${rows([
    ["Host Pays, Friends Join Free", "Only the room creator needs Pro to host unlimited squad members. Everyone invited by link, code, or @username joins 100% free—removing friction when rallying your group."],
    ["Percent of Goal, Never Raw Numbers", "Whether one friend is prepping for a half marathon and another is lifting for hypertrophy, rings compare personal goal completion so everyone stays motivated."],
    ["Private Room Chat & Cheer Nudges", "No public social feed, no strangers, no algorithm. Send workout completions, share meal or form-check photos (Pro), and nudge friends who haven't checked in yet."],
    ["7-Day & 30-Day Group Challenges", "Launch structured Winter Arc, Summer Cut, or daily step sprints directly inside your room with a dedicated cohort leaderboard."],
  ])}
</div></section>

<section class="section tight"><div class="wrap">
  <div class="callout amber">
    <strong>Try Free with Your Gym Partner First:</strong> Every CaliPartner Free account includes one 1-on-1 pair room (2 people) free forever with food logging, workout calendar view, and room text chat. Upgrade to Pro only when you want to expand to larger friend squads or unlock AI coaching.
  </div>
  <p style="margin-top:24px"><a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Create Your Squad Room &rarr;</a> <a class="btn btn-ghost" href="pricing.html" style="margin-left:10px">See Free vs Pro Plans</a></p>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head center"><h2>Friend squad questions</h2></div>
  <div class="faq">
    ${friendsFaqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
</div></section>
${cta}`,
});

// Dedicated Landing Page: /couple-fitness-tracker
const coupleFaqs = [
  ["Can two partners with totally different calorie goals use CaliPartner together?", "Yes. One partner can be in a 1,600 kcal fat-loss cut while the other is in a 2,900 kcal lean bulk. Your shared room compares progress strictly as a percentage of each person's own goal."],
  ["Is the 1-on-1 couple room really free forever?", "Yes. Every Free account includes a full 1-on-1 accountability pair room for two people at zero cost, including food logging, workouts with monthly calendar history, water, steps, and private room text chat."],
  ["How does CaliPartner keep couples tracking healthy and positive?", "CaliPartner uses calm Iris and Teal identity hues instead of green-for-winning/red-for-losing colors, keeps sensitive weight numbers private unless shared, and never rewards eating below safe calorie minimums."],
  ["Can couples share recipes and home-cooked dinners?", "Yes. Save shared home-cooked dinners once under My Meals and both partners can log their individual portions without weighing ingredients twice."],
];

pages["couple-fitness-tracker.html"] = layout({
  file: "couple-fitness-tracker.html",
  title: "Couple Fitness & Calorie Tracker for Partners | CaliPartner",
  desc: "Track meals, workouts, steps, and fasting together in a private 1-on-1 couple room. Built for supportive accountability without comparing raw calories.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.domain}/couple-fitness-tracker.html#webpage`,
        url: `${SITE.domain}/couple-fitness-tracker.html`,
        name: "Couple Fitness & Calorie Tracker for Partners | CaliPartner",
        description: "Track meals, workouts, steps, and fasting together in a private 1-on-1 couple room.",
        mainEntity: { "@id": `${SITE.domain}/#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "CaliPartner", item: `${SITE.domain}/` },
          { "@type": "ListItem", position: 2, name: "Couple Fitness Tracker", item: `${SITE.domain}/couple-fitness-tracker.html` },
        ],
      },
      makeFaqSchema(coupleFaqs),
    ],
  },
  body: `${pageHead("One shared screen for the two of you.", "Stay consistent together as a couple—whether you are cooking dinner at home, walking 10,000 steps, or following completely different nutrition targets.")}

<section class="section tight"><div class="wrap">
  <div class="grid grid-2">
    <div class="card">
      <h3>Two Halves, One Seam</h3>
      <p class="muted" style="margin-top:8px">See your daily progress in Iris on the left and your partner's in Teal on the right. Support each other's streaks without awkward comparisons.</p>
    </div>
    <div class="card">
      <h3>Cut &amp; Bulk on the Same Screen</h3>
      <p class="muted" style="margin-top:8px">One partner cutting at 1,550 kcal and one bulking at 3,000 kcal both reach 100% of their personal goals side by side.</p>
    </div>
    <div class="card">
      <h3>Shared Dinners Without Double Work</h3>
      <p class="muted" style="margin-top:8px">Save shared meals once, adjust individual servings, and pair Pro AI meal scans with natural-language logging when eating out together.</p>
    </div>
    <div class="card">
      <h3>Private by Default</h3>
      <p class="muted" style="margin-top:8px">Control whether your partner sees percentage rings only or meal and macro details—while keeping body weight private unless you choose to share it.</p>
    </div>
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head">
    <h2>Built for long-term relationship habits</h2>
    <p class="lead" style="margin-top:14px">Pair up in seconds with an invite link or code, track workouts and fasting windows together, and keep each other consistent on busy weekdays.</p>
  </div>
  <p><a class="btn btn-primary" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Start Your Free Couple Room &rarr;</a> <a class="btn btn-ghost" href="blog-couples-fitness-boyfriend-girlfriend-guide.html" style="margin-left:10px">Read the Couples Guide</a></p>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head center"><h2>Couples tracking questions</h2></div>
  <div class="faq">
    ${coupleFaqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
</div></section>
${cta}`,
});

// About Page
pages["about.html"] = layout({
  file: "about.html",
  title: "About | CaliPartner",
  desc: "CaliPartner exists because fitness is easier with someone beside you. Learn about our product principles, companionships over competition, and team.",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      {
        "@type": "AboutPage",
        "@id": `${SITE.domain}/about.html#webpage`,
        url: `${SITE.domain}/about.html`,
        name: "About CaliPartner",
        description: "CaliPartner exists because fitness is easier with someone beside you. Learn about our product principles, companionships over competition, and team.",
        mainEntity: {
          "@id": `${SITE.domain}/#organization`,
        },
      },
    ],
  },
  body: `${pageHead("Fitness is easier with someone beside you", "Most trackers are built for one person and most people quit within weeks. We built CaliPartner around the one thing that keeps people going: a person.")}
<section class="section tight"><div class="wrap">
  ${rows([
    ["Who it is for", "Adults 18 and over who train and eat with intention: gym partners, couples, friend groups running a challenge, and solo users who want to add an accountability partner. India-first, expanding globally."],
    ["What we believe", "Companionship beats competition. Nobody should feel they are losing. Two people with completely different goals—a 1,600 kcal cut and a 3,100 kcal bulk—can look at the same screen and both feel supported."],
  ])}
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Our product principles</h2></div>
  ${rows([
    ["Compare to your own goal", "Comparisons show percent of personal target achieved, never raw numbers against someone else's calories."],
    ["Private by default", "Calories, meals, and body weight numbers stay private until you explicitly choose to share them."],
    ["Never reward undereating", "No ranking, badge, or streak is won by eating less than your nutritional safety floor."],
    ["Logging takes seconds", "Barcode scan, AI photo estimate, voice/chat-to-log, and repeat foods take one tap."],
    ["A room survives absence", "If a host lapses, rooms enter a 30-day protected grace state preserving streaks."],
    ["Explainable numbers", "Macro targets and growth recalculations come from published formulas you can inspect."],
  ])}
  <div class="callout amber" style="margin-top:32px">CaliPartner is a fitness and habit-tracking tool and not a medical service. It is not intended for medical or clinical nutrition, pregnancy, or eating-disorder treatment. Consult a physician before changing your diet or exercise routine.</div>
</div></section>
${cta}`,
});

// Contact Page
pages["contact.html"] = layout({
  file: "contact.html",
  title: "Contact and Support | CaliPartner",
  desc: "Contact CaliPartner support for help with your account, billing, refunds, privacy requests or to report a concern.",
  schema: {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE.domain}/contact.html#webpage`,
    url: `${SITE.domain}/contact.html`,
    name: "Contact and Support | CaliPartner",
    description: "Contact CaliPartner support for help with your account, billing, refunds, privacy requests or to report a concern.",
    mainEntity: {
      "@type": "Organization",
      name: SITE.name,
      url: `${SITE.domain}/`,
      email: SITE.email,
      contactPoint: {
        "@type": "ContactPoint",
        email: SITE.email,
        contactType: "customer support",
        availableLanguage: ["English", "Hindi"],
      },
    },
  },
  body: `${pageHead("Contact us", "Questions about your account, billing, or privacy? We reply within 2 business days.")}
<section class="section tight"><div class="wrap grid grid-2" style="align-items:start">
  <div class="card contact-list">
    <div class="contact-item"><strong>General and billing support</strong><a href="mailto:${SITE.email}">${SITE.email}</a></div>
    <div class="contact-item"><strong>Privacy and data requests</strong><a href="mailto:${SITE.email}?subject=Privacy%20request">${SITE.email}</a></div>
    <div class="contact-item"><strong>Report abuse or safety concern</strong><a href="mailto:${SITE.email}?subject=Safety%20report">${SITE.email}</a></div>
    <div class="contact-item"><strong>Web Application</strong><a href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">${SITE.appUrl}</a></div>
    <div class="contact-item"><strong>Business address</strong><span>${SITE.legalName}, ${SITE.address}</span></div>
    <div class="contact-item"><strong>Response time</strong><span>Within 2 business days. Safety reports are prioritised.</span></div>
  </div>
  <form class="card form" id="contact-form" action="mailto:${SITE.email}" method="post" enctype="text/plain">
    <label>Your name<input name="name" id="cf-name" required autocomplete="name"></label>
    <label>Email<input type="email" name="email" id="cf-email" required autocomplete="email"></label>
    <label>Topic<select name="topic" id="cf-topic"><option>Account help</option><option>Billing or refund</option><option>Privacy request</option><option>Report a problem</option><option>Other</option></select></label>
    <label>Message<textarea name="message" id="cf-message" required></textarea></label>
    <button class="btn btn-primary" type="submit" id="cf-submit">Send message</button>
  </form>
</div></section>`,
});

// Blog Hub Page
pages["blog.html"] = layout({
  file: "blog.html",
  title: "Fitness & Nutrition Guides | CaliPartner Journal",
  desc: "Actionable frameworks on partner accountability, habit consistency, regional nutrition, and community fitness challenges.",
  schema: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE.domain}/blog.html#webpage`,
    url: `${SITE.domain}/blog.html`,
    name: "Fitness & Nutrition Guides | CaliPartner Journal",
    description: "Actionable frameworks on partner accountability, habit consistency, regional nutrition, and community fitness challenges.",
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: `${SITE.domain}/`,
    },
  },
  body: blog.indexPage(SITE, I),
});

// Blog Posts Pages
for (const p of blog.posts) {
  pages[p.file] = layout({
    file: p.file,
    title: `${p.title} | CaliPartner`,
    desc: p.desc,
    ogType: "article",
    schema: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": p.title,
      "description": p.desc,
      "datePublished": p.isoDate,
      "dateModified": p.isoDate,
      "author": {
        "@type": "Organization",
        "name": p.author,
        "url": SITE.domain,
      },
      "publisher": {
        "@type": "Organization",
        "name": SITE.name,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE.domain}/assets/favicon.svg`,
        },
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${SITE.domain}/${p.file}`,
      },
    },
    body: blog.articlePage(SITE, p, I),
  });
}

// Legal Pages
for (const [file, p] of Object.entries(legal.pages(SITE))) {
  pages[file] = layout({
    file,
    title: p.title + " | CaliPartner",
    desc: p.desc,
    body: `${pageHead(p.h1, p.lead)}<section><div class="wrap"><article class="prose"><p class="updated">Last updated: ${SITE.updated}</p>${p.html}</article></div></section>`,
  });
}

// 404 Page (for Cloudflare Pages custom 404 handling)
pages["404.html"] = layout({
  file: "404.html",
  title: "Page Not Found | CaliPartner",
  desc: "This page could not be found. Explore CaliPartner features, pricing, guides, or open the web app.",
  noindex: true,
  body: `${pageHead("This page isn’t here.", "The link may have moved or expired. Jump back into CaliPartner below.")}
<section class="section tight"><div class="wrap" style="display:flex;gap:12px;flex-wrap:wrap">
  <a class="btn btn-primary" href="index.html">Back to Home</a>
  <a class="btn btn-ghost" href="features.html">Explore Features</a>
  <a class="btn btn-ghost" href="pricing.html">View Pricing</a>
  <a class="btn btn-ghost" href="blog.html">Read Guides</a>
  <a class="btn btn-ghost" href="${SITE.appUrl}" target="_blank" rel="noopener noreferrer">Open Web App &rarr;</a>
</div></section>`,
});

// Write out all pages
for (const [f, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(__dirname, f), html);
}

// Write Cloudflare Pages _headers and _redirects
const cfHeaders = `/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Strict-Transport-Security: max-age=31536000
`;
fs.writeFileSync(path.join(__dirname, "_headers"), cfHeaders);

const cfRedirects = `https://calipartner.site/* https://www.calipartner.site/:splat 301
/support /contact.html 301
/download / 302
/launch ${SITE.appUrl}/launch 302
/auth/* ${SITE.appUrl}/auth/:splat 302
/invite/* ${SITE.appUrl}/invite/:splat 302
/referral/* ${SITE.appUrl}/referral/:splat 302
`;
fs.writeFileSync(path.join(__dirname, "_redirects"), cfRedirects);

// Write favicon
fs.mkdirSync(path.join(__dirname, "assets"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "assets/favicon.svg"), faviconSvg);

// Write IndexNow key files (support both keys across web & app repos)
const INDEXNOW_KEYS = ["b8f9a2e64c1d30587e9b0a2f4c6d8e1a", "c839f1e46b52478a946b2b6ef4534891"];
INDEXNOW_KEYS.forEach((key) => {
  fs.writeFileSync(path.join(__dirname, `${key}.txt`), key);
});

// Generate sitemap & robots.txt with search-engine & AI crawler optimization
const today = new Date().toISOString().split("T")[0];
const sitemapEntries = Object.keys(pages)
  .filter((f) => f !== "404.html")
  .map((f) => {
    const loc = `${SITE.domain}/${f === "index.html" ? "" : f}`;
    let priority = "0.5";
    let changefreq = "monthly";

    if (f === "index.html") {
      priority = "1.0";
      changefreq = "daily";
    } else if (
      f === "features.html" ||
      f === "pricing.html" ||
      f === "calorie-tracker.html" ||
      f === "fitness-with-friends.html" ||
      f === "couple-fitness-tracker.html"
    ) {
      priority = "0.9";
      changefreq = "daily";
    } else if (f === "blog.html") {
      priority = "0.8";
      changefreq = "daily";
    } else if (f.startsWith("blog-")) {
      priority = "0.8";
      changefreq = "weekly";
    } else if (f === "about.html" || f === "contact.html") {
      priority = "0.7";
      changefreq = "monthly";
    }

    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join("\n");

fs.writeFileSync(
  path.join(__dirname, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`
);

const robotsTxt = `# CaliPartner Robots.txt
# Allow OpenAI Search, Bing, Google, and social previews while opting out of GPTBot training crawls

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: Bingbot
Allow: /

User-agent: msnbot
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
Sitemap: https://calipartner.site/sitemap.xml
`;
fs.writeFileSync(path.join(__dirname, "robots.txt"), robotsTxt);

console.log("Successfully built", Object.keys(pages).length, "pages with Apricot on Espresso branding & October 2026 tiers.");

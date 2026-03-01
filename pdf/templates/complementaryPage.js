module.exports = function complementaryPage(comp) {
  let bulletsHtml = "";
  (comp.bullets || []).forEach(b => {
    bulletsHtml += `<li>${b}</li>`;
  });

  const heroBlock = comp.hero_image
    ? `<div class="hero-image"><img src="${comp.hero_image}" /></div>`
    : "";

  return `
  <div class="comp-page">
    <div class="header">
      <div class="header-left">
        <h1>3 NIGHT 4 DAYS</h1>
        <p>TRAVEL ITINERARY BY VIA KASHMIR</p>
      </div>
      <div class="header-right">
        <h2>VIAKASHMIR</h2>
        <p>TRAVEL SIMPLIFIED</p>
      </div>
    </div>

    <div class="section-bar">
      <h3>DAY WISE ITINERARY</h3>
    </div>

    <div class="comp-header">
      <div class="plus-badge">+</div>
      <div class="comp-info">
        <span class="comp-label">COMPLEMENTARY</span>
        <span class="comp-title">${comp.title || ""}</span>
      </div>
    </div>

    ${heroBlock}

    <div class="activities-container">
      <h4>ACTIVITES</h4>
      <ul class="activities-list">
        ${bulletsHtml}
      </ul>
    </div>

    <div class="footer">
      <div class="footer-left">
        <div class="whatsapp-icon">W</div>
        <span class="footer-text">WhatsApp</span>
        <span class="footer-text" style="margin-left:5mm;">+919186051499</span>
      </div>
      <div class="footer-right">
        <span class="footer-link">contact@viakashmir.com</span>
        <span class="footer-link">www.viakashmir.com</span>
      </div>
    </div>
  </div>
  `;
};

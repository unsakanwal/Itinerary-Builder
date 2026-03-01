module.exports = function inclusionsExclusionsPage(data) {
  const inclusionsHtml = (data.inclusions || []).map(x => `<li>${x}</li>`).join("");
  const exclusionsHtml = (data.exclusions || []).map(x => `<li>${x}</li>`).join("");

  return `
  <div class="inc-exc-page">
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
      <h3>INCLUSIONS/EXCLUSIONS</h3>
    </div>

    <div class="content-container">
      <h4 class="section-title inclusions-title">INCLUSIONS</h4>
      <div class="list-container"><ul>${inclusionsHtml}</ul></div>

      <h4 class="section-title exclusions-title">EXCLUSIONS</h4>
      <div class="list-container"><ul>${exclusionsHtml}</ul></div>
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

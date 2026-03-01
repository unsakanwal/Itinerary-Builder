module.exports = function termsPage(data) {
  const termsHtml   = (data.terms || []).map(x => `<li>${x}</li>`).join("");
  const cancelHtml  = (data.cancellation || []).map(x => `<li>${x}</li>`).join("");
  const expHtml     = (data.expenses || []).map(x => `<li>${x}</li>`).join("");

  return `
  <div class="terms-page">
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
      <h3>TERMS AND CONDITIONS</h3>
    </div>

    <div class="content-container">
      <div class="content-section">
        <h4>Terms &amp; Conditions</h4>
        <ul class="content-list">${termsHtml}</ul>
      </div>
      <div class="content-section">
        <h4>Cancellation Policy</h4>
        <ul class="content-list">${cancelHtml}</ul>
      </div>
      <div class="content-section">
        <h4>Additional Expenses (Indicative)</h4>
        <ul class="content-list">${expHtml}</ul>
      </div>
      <p class="note-text">${data.note || ""}</p>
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

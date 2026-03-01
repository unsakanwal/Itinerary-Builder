module.exports = function musthavesPage(data) {
  const mhHtml  = (data.mustHaves || []).map(x => `<li>${x}</li>`).join("");
  const rrHtml  = (data.responsibilities || []).map(x => `<li>${x}</li>`).join("");

  return `
  <div class="mh-page">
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
      <h3>MUST HAVES</h3>
    </div>

    <div class="content-container">
      <div class="list-container"><ul>${mhHtml}</ul></div>
    </div>

    <div class="section-bar">
      <h3>YOUR ROLES AND RESPONSIBILITIES</h3>
    </div>

    <div class="content-container">
      <div class="list-container"><ul>${rrHtml}</ul></div>
    </div>

    <div class="beige-box payment-details">
      <p><strong>Payment Details:</strong></p>
      <p>Beneficiary Name: <span>${data.payment?.beneficiary || ""}</span></p>
      <p>Account Number: <span>${data.payment?.account || ""}</span></p>
      <p>IFSC CODE: <span>${data.payment?.ifsc || ""}</span></p>
    </div>

    <div class="beige-box contact-box">
      <div class="contact-left">
        <p class="phone">${data.contact?.phone || ""}</p>
        <p class="label">Phone Number</p>
      </div>
      <div class="contact-right">
        <p class="partner-label">Your Travel Partner</p>
        <p class="partner-name">${data.contact?.partner || "Via Kashmir"}</p>
      </div>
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

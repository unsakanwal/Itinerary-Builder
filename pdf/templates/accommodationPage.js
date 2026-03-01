module.exports = function accommodationPage(nights) {
  function getNightLabel(num) {
    const n = Number(num);
    if (!n) return "";
    if (n === 1) return "1st";
    if (n === 2) return "2nd";
    if (n === 3) return "3rd";
    return n + "th";
  }

  function getStars(starRating) {
    const s = Number(starRating);
    if (!s || s < 1) return "";
    return "★".repeat(s);
  }

  let cardsHtml = "";

  nights.forEach((night, idx) => {
    const order = Number(night.night_order) || (idx + 1);
    const nightLabel = getNightLabel(order);

    // Use pre-embedded base64 data URI from pdf.js
    const imgSrc = night.image_data_uri || "";

    cardsHtml += `
      <div class="card">
        <div class="card-content">
          <div class="night-badge">${nightLabel}</div>

          <div class="location-info">
            <span>NIGHTS AT</span> ${night.city || ""}
          </div>

          <h4 class="hotel-name">
            ${night.hotel_name || "HOTEL BOOKED BY GUEST"}
          </h4>

          <div class="stars">
            ${getStars(night.star_rating)}
          </div>

          <div class="details-row">
            <div class="detail-group">
              <span class="detail-label">ROOMS</span>
              <span class="detail-value">${night.room_type || "-"}</span>
            </div>

            <div class="detail-group">
              <span class="detail-label">MEAL PLAN</span>
              <span class="detail-value">${night.meal_plan || "-"}</span>
            </div>
          </div>
        </div>

        <div class="card-image">
          <img src="${imgSrc}" alt="Hotel">
        </div>
      </div>
    `;
  });

  return `
    <div class="a4-page accommodation-page">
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
        <h3>ACCOMODATIONS</h3>
      </div>

      <div class="cards-container">
        ${cardsHtml}
      </div>

      <div class="footer">
        <div class="footer-left">
          <div class="whatsapp-icon">W</div>
          <span class="footer-text">WhatsApp</span>
          <span class="footer-text" style="margin-left: 5mm;">+919186051499</span>
        </div>
        <div class="footer-right">
          <span class="footer-link">contact@viakashmir.com</span>
          <span class="footer-link">www.viakashmir.com</span>
        </div>
      </div>
    </div>
  `;
};

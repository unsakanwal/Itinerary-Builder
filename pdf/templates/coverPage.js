module.exports = function coverPage(trip) {

  function fmtDate(d){
    if(!d) return "";
    const x = new Date(d);
    if (Number.isNaN(x.getTime())) return String(d);
    return x.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  }

  return `
  <div class="page-container">
    <div class="header-banner">
      <div class="logo-box">
        <h1 class="logo-text">VIAKASHMIR</h1>
        <p class="logo-subtext">TRAVEL SIMPLIFIED</p>
      </div>
      <div class="header-title">
        <h2 class="main-title">${trip.duration_label || "3 NIGHT 4 DAYS"}</h2>
        <p class="sub-title">TRAVEL ITINERARY BY VIA KASHMIR</p>
      </div>
    </div>

    <div class="orange-bar">
      BOOK VERIFIED HOTELS | CABS | HORSES | SHIKARAS | HOUSEBOATS | TOUR PACKAGES | ACTIVITIES | VISITS
    </div>

    <div class="body-content">
      <div class="salutation">Dear <strong>${trip.guest_name},</strong></div>
      <div class="greeting">Greetings from <strong>Via Kashmir.</strong></div>

      <div class="message">
        Our team has put up this Quote regarding your upcoming trip. Please review it and
        let us know if you would like any changes to any of the provided services.
        <br /><br />
        Contact details are provided at the end.
      </div>

      <div class="info-grid">
        <div class="info-item">
          <label>Destination</label>
          <span class="value">${trip.destination || "Jammu & Kashmir"}</span>
        </div>
        <div class="info-item">
          <label>Start Date</label>
          <span class="value">${fmtDate(trip.start_date)}</span>
        </div>
        <div class="info-item">
          <label>Duration</label>
          <span class="value">${trip.duration_short || "3N4D"}</span>
        </div>
        <div class="info-item">
          <label>Pax</label>
          <span class="value">${trip.pax || ""}</span>
        </div>
        <div class="info-item">
          <label>Trip ID</label>
          <span class="value">#${trip.trip_code || "VK50126"}</span>
        </div>
      </div>

      <div class="price-container">
        <div>
          <span class="price-label">Quote Price</span>
          <div class="price-main">Total (INR)</div>
          <div class="price-main">${trip.total_price || ""}/-</div>
        </div>
        <div class="price-gst">including GST/-</div>
      </div>

      <div class="footer">
        <span>contact@viakashmir.com</span>
        <span>+91 9186051499</span>
        <span>www.viakashmir.com</span>
      </div>
    </div>
  </div>
  `;
};

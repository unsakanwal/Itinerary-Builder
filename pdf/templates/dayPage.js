module.exports = function dayPage(day) {

  function getDayLabel(num) {
    if (num === 1) return "1ST DAY";
    if (num === 2) return "2ND DAY";
    if (num === 3) return "3RD DAY";
    return num + "TH DAY";
  }

  function formatDate(date) {
    if (!date) return "";
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return String(date);
    // Use UTC parts to avoid timezone shift (DB dates are YYYY-MM-DD)
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const dd = String(d.getUTCDate()).padStart(2, "0");
    const mm = months[d.getUTCMonth()];
    const yyyy = d.getUTCFullYear();
    return `${dd} ${mm} ${yyyy}`;
  }

  let bulletsHtml = "";
  if (day.bullets && day.bullets.length > 0) {
    day.bullets.forEach(bullet => {
      bulletsHtml += `<li>${bullet}</li>`;
    });
  }

  // day.hero_image is already resolved to absolute URL by pdf.js
  const heroSrc = day.hero_image || "";

  // Overnight / transport note text
  const noteText = day.overnight_note || (day.transport_service ? "Transport: " + day.transport_service : "");

  return `
    <div class="a4-page">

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

        <div class="day-header">
            <div class="day-badge">
                <span class="number">${day.sort_order}</span>
                <span class="text">DAY</span>
            </div>
            <div class="day-info">
                <span class="day-date">
                  ${getDayLabel(day.sort_order)} (${formatDate(day.day_date)})
                </span>
                <span class="day-title">
                  ${day.title || ""}
                </span>
            </div>
        </div>

        ${heroSrc ? `<div class="hero-image"><img src="${heroSrc}"></div>` : ""}

        <div class="activities-container">
            <h4>ACTIVITES</h4>

            <ul class="activities-list">
                ${bulletsHtml}
            </ul>

            ${noteText ? `<p class="overnight-stay">${noteText}</p>` : ""}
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

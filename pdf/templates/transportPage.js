module.exports = function transportPage(days) {
  function getDayLabel(num) {
    const n = Number(num);
    if (!n) return "";
    if (n === 1) return "1st";
    if (n === 2) return "2nd";
    if (n === 3) return "3rd";
    return n + "th";
  }

  function formatDateShort(date) {
    if (!date) return "";
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return String(date);
    const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const dayName = dayNames[d.getUTCDay()];
    const dd = String(d.getUTCDate()).padStart(2,"0");
    const mm = months[d.getUTCMonth()];
    return `${dayName}, ${dd} ${mm}`;
  }

  let rowsHtml = "";

  days.forEach(day => {
    const order = Number(day.sort_order) || 0;
    const label = getDayLabel(order);
    const dateStr = day.day_date ? ` (${formatDateShort(day.day_date)})` : "";

    rowsHtml += `
      <tr>
        <td>${label} Day${dateStr}</td>
        <td>${day.title || ""}</td>
        <td>${day.transport_service || "-"}</td>
      </tr>
    `;
  });

  return `
    <div class="transport-page">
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
        <h3>TRANSPORTATIONS</h3>
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th class="col-day">Day</th>
              <th class="col-service">Service</th>
              <th class="col-vehicle">Vehicle / Activity</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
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

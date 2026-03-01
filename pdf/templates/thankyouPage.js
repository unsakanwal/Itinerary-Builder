module.exports = function thankyouPage(data) {
  const hikerBlock = data.hiker_img
    ? `<img src="${data.hiker_img}" class="hiker-illustration" />`
    : "";

  return `
  <div class="ty-page">
    <div class="thank-you-container">
      <h1 class="thank-you-title">THANK YOU!</h1>
      <p class="thank-you-sub">${data.brand || "VIAKASHMIR"}</p>
    </div>

    <div class="footer-elements">
      <div class="footer-item">
        <span>📞</span>
        <span>${data.phone || ""}</span>
      </div>
      <div class="footer-item">
        <div class="contact-badge">Contact Us</div>
      </div>
      <div class="footer-item">
        <span>🌐</span>
        <span>${data.website || ""}</span>
      </div>
    </div>

    <svg class="curly-arrow" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 80C30 80 40 40 60 40C80 40 90 60 80 70C70 80 60 60 70 50" stroke="white" stroke-width="2" stroke-linecap="round"/>
      <path d="M65 45L70 50L65 55" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>

    ${hikerBlock}
  </div>
  `;
};

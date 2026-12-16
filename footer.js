document.addEventListener("DOMContentLoaded", () => {
  const footerHTML = `
    <footer>
      <p>&copy; 2026 by Carrie Belisle | All Rights Reserved.</p>
      <a href="#top" id="back-to-top" aria-label="Back to top">
  <i class="fa-solid fa-angle-up"></i>
  </a>
    </footer>
  `;
  
  document.body.insertAdjacentHTML("beforeend", footerHTML);
});
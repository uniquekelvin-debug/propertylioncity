document.addEventListener("DOMContentLoaded", () => {
  // Bedroom filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  const tableRows = document.querySelectorAll("#units-table tbody tr");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      tableRows.forEach((row) => {
        if (filter === "all" || row.getAttribute("data-category") === filter) {
          row.classList.remove("hidden-row");
        } else {
          row.classList.add("hidden-row");
        }
      });
    });
  });

  // Enquiry form -> pre-filled WhatsApp message to Kelvin Lim
  const enquiryForm = document.getElementById("enquiry-form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("buyer-name").value.trim();
      const phone = document.getElementById("buyer-phone").value.trim();
      const unit = document.getElementById("unit-interest").value;

      const message = `Hi Kelvin, my name is ${name} (${phone}). I am interested in Parksuites at Holland Grove Road (${unit}). Please share the floor plans and viewing availability.`;
      const waUrl = `https://wa.me/6593388999?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
});

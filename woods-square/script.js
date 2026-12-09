(function () {
  const dataEl = document.getElementById("woods-square-units-data");
  if (!dataEl) return;

  const units = JSON.parse(dataEl.textContent);
  const categorySelect = document.getElementById("filter-category");
  const towerSelect = document.getElementById("filter-tower");
  const conditionSelect = document.getElementById("filter-condition");
  const availabilitySelect = document.getElementById("filter-availability");
  const resetBtn = document.getElementById("reset-filters");
  const container = document.getElementById("tables-container");
  const countEl = document.getElementById("unit-count");

  const categoryOrder = [
    "Small Units (500–1,000 sqft)",
    "Medium Units (1,000–2,000 sqft)",
    "Large Units (2,000+ sqft)"
  ];

  const towerOrder = ["Tower 1", "Tower 2", "SOLO 1", "SOLO 2"];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const selectedCategory = categorySelect.value;
    const selectedTower = towerSelect.value;
    const selectedCondition = conditionSelect.value;
    const selectedAvailability = availabilitySelect.value;

    const filtered = units.filter((u) => {
      if (selectedCategory !== "ALL" && u.category !== selectedCategory) return false;
      if (selectedTower !== "ALL" && u.tower !== selectedTower) return false;
      if (selectedCondition !== "ALL" && u.condition !== selectedCondition) return false;
      if (selectedAvailability === "IMMEDIATE" && u.availability !== "Immediate") return false;
      if (selectedAvailability === "UPCOMING" && u.availability === "Immediate") return false;
      return true;
    });

    countEl.textContent = `Showing ${filtered.length} of ${units.length} available units`;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No office units match your current filter selection. Click <strong>Reset</strong> to view all available units.</div>`;
      return;
    }

    let html = "";

    categoryOrder.forEach((cat) => {
      const catUnits = filtered.filter((u) => u.category === cat);
      if (catUnits.length === 0) return;

      html += `<div class="category-block">`;
      html += `<h3 class="category-title">${escapeHtml(cat)}</h3>`;

      towerOrder.forEach((tower) => {
        const towerUnits = catUnits.filter((u) => u.tower === tower);
        if (towerUnits.length === 0) return;

        html += `
          <div class="tower-group">
            <div class="tower-header">
              <h4>${escapeHtml(tower)}</h4>
              <span class="tower-count">${towerUnits.length} unit${towerUnits.length > 1 ? "s" : ""}</span>
            </div>
            <div class="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Unit</th>
                    <th>Size (sqft)</th>
                    <th>Rental psf</th>
                    <th>Monthly Rental</th>
                    <th>Condition</th>
                    <th>Availability</th>
                    <th>Remarks</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
        `;

        towerUnits.forEach((u) => {
          const condClass = u.condition === "Partial Fitted" ? "pill-fitted" : "pill-bare";
          const availClass = u.availability === "Immediate" ? "pill-immediate" : "pill-date";
          const waMessage = encodeURIComponent(
            `Hi Kelvin, I am interested in Woods Square ${u.tower} unit ${u.unit} (${u.size.toLocaleString()} sqft, ${u.monthly}/mth). Please share more details.`
          );

          html += `
            <tr>
              <td><span class="unit-code">${escapeHtml(u.unit)}</span></td>
              <td>${u.size.toLocaleString()}</td>
              <td>${escapeHtml(u.psf)}</td>
              <td><strong>${escapeHtml(u.monthly)}</strong></td>
              <td><span class="pill ${condClass}">${escapeHtml(u.condition)}</span></td>
              <td><span class="pill ${availClass}">${escapeHtml(u.availability)}</span></td>
              <td>${escapeHtml(u.remarks)}</td>
              <td>
                <a class="enquire-link" href="https://wa.me/6593388999?text=${waMessage}" target="_blank" rel="noopener noreferrer">
                  Enquire
                </a>
              </td>
            </tr>
          `;
        });

        html += `
                </tbody>
              </table>
            </div>
          </div>
        `;
      });

      html += `</div>`;
    });

    container.innerHTML = html;
  }

  [categorySelect, towerSelect, conditionSelect, availabilitySelect].forEach((el) => {
    el.addEventListener("change", render);
  });

  resetBtn.addEventListener("click", () => {
    categorySelect.value = "ALL";
    towerSelect.value = "ALL";
    conditionSelect.value = "ALL";
    availabilitySelect.value = "ALL";
    render();
  });

  render();
})();

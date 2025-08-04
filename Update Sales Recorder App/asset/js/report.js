document.addEventListener("DOMContentLoaded", () => {
  loadReportTables();
});

function loadReportTables() {
  const drugs = getFromStore(DRUG_STORE_KEY) || [];
  const stocks = getFromStore(DRUG_STOCK_STORE_KEY) || [];
  const sales = getFromStore(SALES_STORE_KEY) || [];

  loadDrugsTable(drugs);
  loadStockTable(stocks, drugs);
  loadSalesTable(sales, drugs);


function loadDrugsTable(drugs) {
  const tbody = document.querySelector("#tblDrugs tbody");
  tbody.innerHTML = "";

  if (!drugs || drugs.length < 1) return;

  const classification = CLASSIFICATION || [];
  const grammage = GRAMMAGES || [];
  const nafdac = NAFDAC || [];
  const statuss = STATUS || [];

  drugs.forEach((d) => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${d.id}</td>
      <td>${d.drugName}</td>
      <td>${d.drugTitle}</td>
      <td>${d.manufacturer}</td>
      <td>₦${d.price}</td>
      <td>${grammage[d.grammageId] || ""}</td>
      <td>${nafdac[d.nafdacId] || ""}</td>
      <td>${statuss[d.statusId] || ""}</td>
      <td>${classification[d.classifyId] || ""}</td>
    `;
  });
}

function loadStockTable(stocks, drugs) {
  const tbody = document.querySelector("#tblStock tbody");
  tbody.innerHTML = "";
  stocks.forEach(s => {
    const drug = drugs.find(d => d.id === s.drugId);
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${s.id}</td>
      <td>${drug ? drug.drugName : "Unknown"}</td>
      <td>${s.quantity}</td>
      <td>${s.expiryDate}</td>
      <td>${STATUS[s.status]}</td>`;
  });
}

function loadSalesTable(sales, drugs) {
  const tbody = document.querySelector("#tblSales tbody");
  tbody.innerHTML = "";
  sales.forEach(s => {
    const drug = drugs.find(d => d.id === s.drugId);
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${s.id}</td>
      <td>${s.customerName}</td>
      <td>${drug ? drug.drugName : "Unknown"}</td>
      <td>${s.quantity}</td>
      <td>₦${s.total}</td>`;
  });
}
}
// drugStock.js



document.addEventListener("DOMContentLoaded", function () {
  loadDrugStockData();
});

const tbStudent = document.getElementById("tbStudent");
const tBody = document.querySelector("#tbStudent tbody");

function loadDrugStockData() {
  const stockData = getFromStore(DRUG_STOCK_STORE_KEY) || [];
  const drugList = getFromStore(DRUG_STORE_KEY) || [];

  if (stockData.length < 1) return;

  tBody.innerHTML = ""; // clear table before loading

  stockData.forEach((obj) => {
    // Find drug details by drugId
    const drugInfo = drugList.find((d) => d.id === obj.drugId);

    const newRow = tBody.insertRow();
    newRow.innerHTML =
      `<td>${obj.id}</td>` +
      `<td>${drugInfo ? drugInfo.drugName : "Unknown Drug"}</td>` +
      `<td>${obj.quantity}</td>` +
      `<td>${obj.expiryDate}</td>` +
      `<td>${STATUS[obj.status] || "Unknown"}</td>` +
      `<td>
          <input type='button' value='Edit' onclick='editDrugStockItem(${obj.id})' class='w3-button w3-dark-grey'>
          <input type='button' value='Remove' onclick='removeDrugStockItem(${obj.id})' class='w3-button w3-red'>
       </td>`;
  });
}

function showAddForm() {
  window.location.href = "../../addDrugStock.html";
}

function editDrugStockItem(id) {
  const stockData = getFromStore(DRUG_STOCK_STORE_KEY) || [];
  const selected = stockData.find((x) => x.id === id);

  if (!selected) {
    alert("Invalid Item Selection");
    return;
  }

  setToStore(SELECTED_DRUG_STOCK_STORE_KEY, selected);
  window.location.href = "../../editDrugStock.html";
}

function removeDrugStockItem(id) {
  let stockData = getFromStore(DRUG_STOCK_STORE_KEY) || [];

  if (!confirm("The selected item will be deleted permanently! Are you sure?"))
    return;

  stockData = stockData.filter((x) => x.id !== id);
  setToStore(DRUG_STOCK_STORE_KEY, stockData);
  window.location.href = "../../drugStock.html";
}

function clearClassItems() {
  if (!confirm("All Items will be cleared permanently! Are you sure?")) return;
  clearStore(DRUG_STOCK_STORE_KEY);
  window.location.href = "../../drugStock.html";
}


// drugSales.js


document.addEventListener("DOMContentLoaded", function () {
  loadDrugSalesData();
});

const tbStudent = document.getElementById("tbStudent");
const tBody = document.querySelector("#tbStudent tbody");

function loadDrugSalesData() {
  const stockData = getFromStore(SALES_STORE_KEY) || [];
  const drugList = getFromStore(DRUG_STORE_KEY) || [];

  if (stockData.length < 1) return;

  tBody.innerHTML = ""; // clear table before loading

  stockData.forEach((obj) => {
    // Find drug details by drugId
    const drugInfo = drugList.find((d) => d.id === obj.drugId);

    const newRow = tBody.insertRow();
    newRow.innerHTML =
      `<td>${obj.id}</td>` +
      `<td>${obj.customerName}</td>` +
      `<td>${drugInfo ? drugInfo.drugName + " " + drugInfo.drugTitle : "Unknown Drug"}</td>` +
      `<td>${obj.quantity}</td>` +
      `<td>${obj.total}</td>` +
      `<td>
          <input type='button' value='Edit' onclick='editDrugSalesItem(${obj.id})' class='w3-button w3-dark-grey'>
          <input type='button' value='Remove' onclick='removeDrugSalesItem(${obj.id})' class='w3-button w3-red'>
       </td>`;
  });
}



function showAddForm() {
  window.location.href = "../../addDrugSales.html";
}

function editDrugSalesItem(id) {
  const stockData = getFromStore(SALES_STORE_KEY) || [];
  const selected = stockData.find((x) => x.id === id);

  if (!selected) {
    alert("Invalid Item Selection");
    return;
  }

  setToStore(SELECTED_SALES_STORE_KEY, selected);
  window.location.href = "../../editDrugSales.html";
}

function removeDrugSalesItem(id) {
  let stockData = getFromStore(SALES_STORE_KEY) || [];

  if (!confirm("The selected item will be deleted permanently! Are you sure?"))
    return;

  stockData = stockData.filter((x) => x.id !== id);
  setToStore(SALES_STORE_KEY, stockData);
  window.location.href = "../../drugSales.html";
}

function clearClassItems() {
  if (!confirm("All Items will be cleared permanently! Are you sure?")) return;
  clearStore(SALES_STORE_KEY);
  window.location.href = "../../drugSales.html";
}


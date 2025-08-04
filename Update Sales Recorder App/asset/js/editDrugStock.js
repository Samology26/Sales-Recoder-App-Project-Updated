// editDrugStock.js


document.addEventListener("DOMContentLoaded", function () {
  loadRegDrugs();
  loadStatus();
  loadSelectedStock();
});

const regDrugs = document.getElementById("regdrug");
const squantity = document.getElementById("quantity");
const expDate = document.getElementById("expiDate");
const statusis = document.getElementById("statuse");

let selectedStock = null;

function loadRegDrugs() {
  regDrugs.innerHTML = "";

  const drugs = getFromStore(DRUG_STORE_KEY) || [];
  let option = document.createElement("option");
  option.textContent = "-- Select Registered Drug --";
  option.value = 0;
  regDrugs.appendChild(option);

  drugs.forEach((x) => {
    option = document.createElement("option");
    option.textContent = `${x.drugName} ${x.drugTitle}`;
    option.value = x.id;
    regDrugs.appendChild(option);
  });
}

function loadStatus() {
  statusis.innerHTML = "";
  const statuss = STATUS || [];
  statuss.forEach((x, index) => {
    const option = document.createElement("option");
    option.textContent = x;
    option.value = index;
    statusis.appendChild(option);
  });
}

function loadSelectedStock() {
  selectedStock = getFromStore(SELECTED_DRUG_STOCK_STORE_KEY);
  if (!selectedStock) {
    alert("No item selected for editing");
    window.location.href = "../../drugStock.html";
    return;
  }

  // Pre-fill form fields
  regDrugs.value = selectedStock.drugId;
  squantity.value = selectedStock.quantity;
  expDate.value = selectedStock.expiryDate;
  statusis.value = selectedStock.status;
}

function updateDrugStock() {
  if (!selectedStock) return;

  const regDrugsVal = regDrugs.value;
  const squantityVal = squantity.value;
  const expDateVal = expDate.value;
  const statusVal = statusis.value;

  const today = new Date().toISOString().split("T")[0];

  //  Validation
  if (regDrugsVal === "" || regDrugsVal === "0" || parseInt(regDrugsVal) < 1) {
    alert("Kindly select a registered drug");
    return;
  }

  if (squantityVal === "" || squantityVal <= 0) {
    alert("Quantity must be greater than 0");
    return;
  }

  if (expDateVal === "") {
    alert("Expiry date cannot be empty");
    return;
  }

  if (expDateVal <= today) {
    alert("Expiry date must be in the future");
    return;
  }

  if (statusVal === "" || statusVal === "0" || parseInt(statusVal) < 1) {
    alert("Kindly select drug status");
    return;
  }

  //  Update the selected stock
  const stockData = getFromStore(DRUG_STOCK_STORE_KEY) || [];
  const index = stockData.findIndex((x) => x.id === selectedStock.id);

  if (index === -1) {
    alert("Stock item not found");
    return;
  }

  stockData[index] = {
    ...stockData[index],
    drugId: parseInt(regDrugsVal),
    quantity: parseInt(squantityVal),
    expiryDate: expDateVal,
    status: parseInt(statusVal),
  };

  setToStore(DRUG_STOCK_STORE_KEY, stockData);
  alert("Drug stock updated successfully");
  window.location.href = "../../drugStock.html";
}



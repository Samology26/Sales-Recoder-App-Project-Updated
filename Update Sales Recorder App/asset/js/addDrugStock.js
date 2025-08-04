// addDrugStock.js


document.addEventListener("DOMContentLoaded", function () {
  loadRegDrugs();
  loadStatus();
});

const regDrugs = document.getElementById("regdrug");
const squantity = document.getElementById("quantity");
const expDate = document.getElementById("expiDate");
const statusis = document.getElementById("statuse");

function loadRegDrugs() {
  regDrugs.innerHTML = "";

  const regisdrugs = getFromStore(DRUG_STORE_KEY) || [];
  if (regisdrugs.length < 1) {
    alert("Registered Drug list is empty");
    window.location.href = "../../drugStock.html";
    return;
  }

  let option = document.createElement("option");
  option.textContent = "-- Select Registered Drug --";
  option.value = 0;
  regDrugs.appendChild(option);

  regisdrugs.forEach((x) => {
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

function addDrugStock() {
  const regDrugsVal = regDrugs.value;
  const squantityVal = squantity.value;
  const expDateVal = expDate.value;
  const statusVal = statusis.value;

  const today = new Date().toISOString().split("T")[0];

  if (regDrugsVal === "" || regDrugsVal === "0" || parseInt(regDrugsVal) < 1) {
    alert("Kindly Select Registered Drug");
    return false;
  }

  if (squantityVal === "" || squantityVal <= 0) {
    alert("Quantity must be greater than 0");
    return false;
  }

  if (expDateVal === "") {
    alert("Expiry date cannot be empty");
    return false;
  }

  if (expDateVal <= today) {
    alert("Expiry date must be in the future");
    return false;
  }

  if (statusVal === "" || statusVal === "0" || parseInt(statusVal) < 1) {
    alert("Kindly Select Drug Status");
    return false;
  }

  const store = getFromStore(DRUG_STOCK_STORE_KEY) || [];

  const obj = {
    id: store.length + 1,
    drugId: parseInt(regDrugsVal),
    quantity: parseInt(squantityVal), // ✅ use proper property name
    expiryDate: expDateVal, // ✅ save as string
    status: parseInt(statusVal),
  };

  saveToStore(DRUG_STOCK_STORE_KEY, obj);
  alert(`Drug stock was added successfully`);
  window.location.href = "../../drugStock.html";
}

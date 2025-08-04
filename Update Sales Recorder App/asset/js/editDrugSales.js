// editDrugSales.js


document.addEventListener("DOMContentLoaded", function () {
  loadRegDrugs();
  loadSelectedSale();

  // Auto-calculate total when drug or quantity changes
  regDrugs.addEventListener("change", calculateTotal);
  squantity.addEventListener("input", calculateTotal);
});

const regDrugs = document.getElementById("regdrug");
const squantity = document.getElementById("quantity");
const cusName = document.getElementById("cusName");
const totalInput = document.getElementById("totale");

let selectedSale = null;

function loadRegDrugs() {
  regDrugs.innerHTML = "";

  const drugs = getFromStore(DRUG_STORE_KEY) || [];
  let option = document.createElement("option");
  option.textContent = "-- Select Registered Drug --";
  option.value = 0;
  regDrugs.appendChild(option);

  drugs.forEach((x) => {
    option = document.createElement("option");
    option.textContent = `${x.drugName} ${x.drugTitle} (₦${x.price})`;
    option.value = x.id;
    regDrugs.appendChild(option);
  });
}

function loadSelectedSale() {
  selectedSale = getFromStore(SELECTED_SALES_STORE_KEY);
  if (!selectedSale) {
    alert("No sale item selected for editing");
    window.location.href = "../../drugSales.html";
    return;
  }

  cusName.value = selectedSale.customerName;
  regDrugs.value = selectedSale.drugId;
  squantity.value = selectedSale.quantity;
  totalInput.value = selectedSale.total;
}

function calculateTotal() {
  const regDrugsVal = parseInt(regDrugs.value);
  const qty = parseInt(squantity.value) || 0;

  if (!regDrugsVal || regDrugsVal < 1) {
    totalInput.value = "";
    return;
  }

  const drugList = getFromStore(DRUG_STORE_KEY) || [];
  const selectedDrug = drugList.find((d) => d.id === regDrugsVal);

  if (!selectedDrug) {
    totalInput.value = "";
    return;
  }

  const total = qty * parseFloat(selectedDrug.price || 0);
  totalInput.value = total.toFixed(2);
}

function updateDrugSales() {
  if (!selectedSale) return;

  const cusNameVal = cusName.value.trim();
  const regDrugsVal = regDrugs.value;
  const qtyVal = squantity.value;

  if (cusNameVal === "") {
    alert("Customer name cannot be empty");
    return;
  }

  if (regDrugsVal === "" || regDrugsVal === "0" || parseInt(regDrugsVal) < 1) {
    alert("Kindly select a registered drug");
    return;
  }

  if (qtyVal === "" || qtyVal <= 0) {
    alert("Quantity must be greater than 0");
    return;
  }

  const drugList = getFromStore(DRUG_STORE_KEY) || [];
  const selectedDrug = drugList.find((d) => d.id === parseInt(regDrugsVal));

  if (!selectedDrug) {
    alert("Selected drug not found");
    return;
  }

  const totalPrice = parseFloat(selectedDrug.price) * parseInt(qtyVal);

  // Update the selected sale
  const salesData = getFromStore(SALES_STORE_KEY) || [];
  const index = salesData.findIndex((x) => x.id === selectedSale.id);

  if (index === -1) {
    alert("Sale item not found");
    return;
  }

  if (
    cusNameVal.includes("0") ||
    cusNameVal.includes("1") ||
    cusNameVal.includes("2") ||
    cusNameVal.includes("3") ||
    cusNameVal.includes("4") ||
    cusNameVal.includes("5") ||
    cusNameVal.includes("6") ||
    cusNameVal.includes("7") ||
    cusNameVal.includes("8") ||
    cusNameVal.includes("9") ||
    cusNameVal.includes("!") ||
    cusNameVal.includes("@") ||
    cusNameVal.includes("#") ||
    cusNameVal.includes("$") ||
    cusNameVal.includes("%") ||
    cusNameVal.includes("^") ||
    cusNameVal.includes("&") ||
    cusNameVal.includes("*") ||
    cusNameVal.includes("(") ||
    cusNameVal.includes(")") ||
    cusNameVal.includes("_") ||
    cusNameVal.includes("-") ||
    cusNameVal.includes("=") ||
    cusNameVal.includes("+") ||
    cusNameVal.includes("]") ||
    cusNameVal.includes("[") ||
    cusNameVal.includes("{") ||
    cusNameVal.includes("}") ||
    cusNameVal.includes("'") ||
    cusNameVal.includes("?") ||
    cusNameVal.includes("/") ||
    cusNameVal.includes(">") ||
    cusNameVal.includes(",") ||
    cusNameVal.includes("<") ||
    cusNameVal.includes(";") ||
    cusNameVal.includes(":") ||
    cusNameVal.includes("\\") || // double backslash because \ is escape character
    cusNameVal.includes("|") ||
    cusNameVal.includes("`") ||
    cusNameVal.includes("~")
  ) {
    alert("Only Alphabet are allowed for Customer-Name")
    return false;
  }


  salesData[index] = {
    ...salesData[index],
    customerName: cusNameVal,
    drugId: parseInt(regDrugsVal),
    quantity: parseInt(qtyVal),
    price: parseFloat(selectedDrug.price),
    total: totalPrice,
    date: selectedSale.date // keep original date
  };

  setToStore(SALES_STORE_KEY, salesData);
  alert("Drug sale updated successfully");
  window.location.href = "../../drugSales.html";
}

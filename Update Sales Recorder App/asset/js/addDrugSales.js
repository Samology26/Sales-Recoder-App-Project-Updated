// addDrugSales.js

{
  document.addEventListener("DOMContentLoaded", function () {
    loadRegDrugs();

    // Listen for changes to quantity or drug selection to update total
    regDrugs.addEventListener("change", calculateTotal);
    squantity.addEventListener("input", calculateTotal);
  });

  const regDrugs = document.getElementById("regdrug");
  const squantity = document.getElementById("quantity");
  const cusName = document.getElementById("cusName");
  const totalInput = document.getElementById("totale");

  function loadRegDrugs() {
    regDrugs.innerHTML = "";

    const regisdrugs = getFromStore(DRUG_STORE_KEY) || [];
    if (regisdrugs.length < 1) {
      alert("Registered Drug list is empty");
      window.location.href = "../../drugSales.html";
      return;
    }

    let option = document.createElement("option");
    option.textContent = "-- Select Registered Drug --";
    option.value = 0;
    regDrugs.appendChild(option);

    regisdrugs.forEach((x) => {
      option = document.createElement("option");
      option.textContent = `${x.drugName} ${x.drugTitle} (₦${x.price})`;
      option.value = x.id;
      regDrugs.appendChild(option);
    });
  }

  // ✅ Auto-calculate total when drug or quantity changes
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
    totalInput.value = total.toFixed(2); // format to 2 decimal places
  }

  function addDrugSales() {
    const regDrugsVal = regDrugs.value;
    const qtyVal = squantity.value;
    const cusNameVal = cusName.value.trim();

    if (cusNameVal === "") {
      alert("Customer name cannot be empty");
      return false;
    }

    if (regDrugsVal === "" || regDrugsVal === "0" || parseInt(regDrugsVal) < 1) {
      alert("Kindly Select Registered Drug");
      return false;
    }

    if (qtyVal === "" || qtyVal <= 0) {
      alert("Quantity must be greater than 0");
      return false;
    }

    const drugList = getFromStore(DRUG_STORE_KEY) || [];
    const selectedDrug = drugList.find((d) => d.id === parseInt(regDrugsVal));

    if (!selectedDrug) {
      alert("Selected drug not found");
      return false;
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


    const totalPrice = parseFloat(selectedDrug.price) * parseInt(qtyVal);

    const store = getFromStore(SALES_STORE_KEY) || [];

    const obj = {
      id: store.length + 1,
      customerName: cusNameVal,
      drugId: parseInt(regDrugsVal),
      quantity: parseInt(qtyVal),
      price: parseFloat(selectedDrug.price),
      total: totalPrice,
      date: new Date().toISOString().split("T")[0], // Save today's date
    };

    saveToStore(SALES_STORE_KEY, obj);
    alert(`Drug Sale was added successfully`);
    window.location.href = "../../drugSales.html";
  }
}

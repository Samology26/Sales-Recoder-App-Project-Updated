// // dashboard.js


// const clCount = document.getElementById("clCount");
// const studCount = document.getElementById("studCount");
// const attdCount = document.getElementById("attdCount");
// const useCount = document.getElementById("useCount");

// document.addEventListener("DOMContentLoaded", function () {
//   loadCounts();
// });

// function loadCounts() {
//   const drugData = getFromStore(DRUG_STORE_KEY);
//   if (drugData !== null) clCount.textContent = drugData.length.toString();

// //   const stockData = getFromStore(STUDENT_STORE_KEY);
// //   if (stockData !== null) studCount.textContent = stockData.length.toString();

//   studCount.textContent = "0";
//   attdCount.textContent = "0";
//   useCount.textContent = "0";
// }



// dashboard.js

const clCount = document.getElementById("clCount");
const studCount = document.getElementById("studCount");
const attdCount = document.getElementById("attdCount");
const useCount = document.getElementById("useCount");

document.addEventListener("DOMContentLoaded", function () {
  loadCounts();
});

function loadCounts() {
  // Get data from localStorage
  const drugData = getFromStore(DRUG_STORE_KEY) || [];
  const salesData = getFromStore(SALES_STORE_KEY) || [];
  const stockData = getFromStore(DRUG_STOCK_STORE_KEY) || [];

  // Total number of drugs registered
  clCount.textContent = drugData.length.toString();

  // Total number of sales
  studCount.textContent = salesData.length.toString();

  // Total amount of sales
  const totalAmount = salesData.reduce((sum, s) => sum + (s.total || 0), 0);
  attdCount.textContent = "₦" + totalAmount.toLocaleString();

  // Overall quantity of drugs in stock
  const totalStock = stockData.reduce((sum, s) => sum + (s.quantity || 0), 0);
  useCount.textContent = totalStock.toString();
}

// const tt = ["#","$","%"]
// if(txtInput.)
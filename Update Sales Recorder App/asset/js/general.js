// general.js


// Get the Sidebar
var mySidebar = document.getElementById("mySidebar");
// Get the DIV with overlay effect
var overlayBg = document.getElementById("myOverlay");

// Toggle between showing and hiding the sidebar, and add overlay effect
function w3_open() {
    if (mySidebar.style.display === "block") {
        mySidebar.style.display = "none";
        overlayBg.style.display = "none";
    } else {
        mySidebar.style.display = "block";
        overlayBg.style.display = "block";
    }
}

// Close the sidebar with the close button
function w3_close() {
    mySidebar.style.display = "none";
    overlayBg.style.display = "none";
}

//==================== MY CODE ====================
const DRUG_STORE_KEY = "drugStoreData";
const SELECTED_DRUG_STORE_KEY = "selDrugStoreData";
const DRUG_STOCK_STORE_KEY = "drugStockStoreData";
const SELECTED_DRUG_STOCK_STORE_KEY = "selStockStoredata";
const SALES_STORE_KEY = "salesStoreData";
const SELECTED_SALES_STORE_KEY = "selSalesStoreData";



const COMBINE_DRUG_STOCK_STORE_KEY = "comDrugStockStoreData";

const NAFDAC = ["--Select NAFDAC APPROVEMENT--", "Yes", "No"];

const STATUS = ["--Select Drug Status--", "Available", "Unavailable"]

const GRAMMAGES = ["-- Select Grammage --", "1mg", "2mg", "5mg",
    "10mg", "20mg", "30mg", "40mg", "50mg", "60mg", "70mg", "80mg", "90mg", "100mg",
    "110mg", "120mg", "130mg", "140mg", "150mg", "160mg", "170mg", "180mg", "190mg", "200mg",
    "210mg", "220mg", "230mg", "240mg", "250mg", "260mg", "270mg", "280mg", "290mg", "300mg",
    "310mg", "320mg", "330mg", "340mg", "350mg", "360mg", "370mg", "380mg", "390mg", "400mg",
    "410mg", "420mg", "430mg", "440mg", "450mg", "460mg", "470mg", "480mg", "490mg", "500mg",
    "510mg", "520mg", "530mg", "540mg", "550mg", "560mg", "570mg", "580mg", "590mg", "600mg",
    "610mg", "620mg", "630mg", "640mg", "650mg", "660mg", "670mg", "680mg", "690mg", "700mg",
    "710mg", "720mg", "730mg", "740mg", "750mg", "760mg", "770mg", "780mg", "790mg", "800mg",
    "810mg", "820mg", "830mg", "840mg", "850mg", "860mg", "870mg", "880mg", "890mg", "900mg",
    "910mg", "920mg", "930mg", "940mg", "950mg", "960mg", "970mg", "980mg", "990mg", "1000mg"

];

const CLASSIFICATION = [
    "-- Select Classification --",
    "Analgesics",
    "Antibiotics",
    "Antivirals",
    "Antifungals",
    "Anti-inflammatory",
    "Anti‑malaria",
    "Antiparasitic",
    "Antihistamines",
    "Antihypertensives",
    "Diuretics",
    "Anticoagulants",
    "Antiplatelets",
    "Thrombolytics",
    "Statins (Lipid‑lowering)",
    "Beta‑blockers",
    "ACE inhibitors",
    "ARBs (Angiotensin II receptor blockers)",
    "Calcium channel blockers",
    "Antiarrhythmics",
    "Antianginals",
    "Digitalis glycosides",
    "Hypoglycemics",
    "Insulins",
    "GLP‑1 agonists",
    "DPP‑4 inhibitors",
    "Sulfonylureas",
    "Biguanides",
    "SGLT2 inhibitors",
    "Thyroid agents",
    "Antithyroid drugs",
    "Hormone replacement therapies",
    "Contraceptives",
    "Selective estrogen receptor modulators",
    "Bisphosphonates",
    "Calcitonin",
    "Vitamin D analogs",
    "Anti‑osteoporotics",
    "Proton pump inhibitors",
    "H2‑receptor antagonists",
    "Antacids",
    "Laxatives",
    "Antidiarrheals",
    "Antiemetics",
    "Antispasmodics",
    "Bronchodilators",
    "Inhaled corticosteroids",
    "Leukotriene modifiers",
    "Mast cell stabilizers",
    "Mucolytics",
    "Decongestants",
    "Cough suppressants",
    "Expectorants",
    "Antipsychotics",
    "Antidepressants",
    "Anxiolytics",
    "Mood stabilizers",
    "Stimulants",
    "Sedative‑hypnotics",
    "Narcotic analgesics (opioids)",
    "Non‑steroidal anti‑inflammatory drugs (NSAIDs)",
    "Corticosteroids",
    "Immunosuppressants",
    "Monoclonal antibodies",
    "Calcineurin inhibitors",
    "mTOR inhibitors",
    "VEGF inhibitors",
    "Tyrosine kinase inhibitors",
    "Proteasome inhibitors",
    "Checkpoint inhibitors",
    "Antineoplastics",
    "Alkylating agents",
    "Antimetabolites",
    "Topoisomerase inhibitors",
    "Taxanes",
    "Anthracyclines",
    "Vinca alkaloids",
    "Hormonal anticancer agents",
    "PARP inhibitors",
    "Bispecific T‑cell engagers (BiTEs)",
    "CAR‑T cell therapies",
    "Vaccines",
    "Immunoglobulins",
    "Interferons",
    "Colony‑stimulating factors",
    "Antioxidants",
    "Chelating agents",
    "Anti‑gout agents",
    "Uricosurics",
    "Anticonvulsants",
    "Antimigraine agents",
    "Antidementia agents",
    "Smoking cessation agents",
    "Smoking deterrents",
    "Antidotes",
    "Alcohol deterrents",
    "Local anesthetics",
    "General anesthetics",
    "Bone resorption inhibitors",
    "PCSK9 inhibitors",
    "BCR‑ABL tyrosine kinase inhibitors",
    "EGFR inhibitors",
    "CD‑20 monoclonal antibodies",
    "CD‑19 monoclonal antibodies",
    "CD‑30 monoclonal antibodies",
    "CD‑33 monoclonal antibodies",
    "CD‑38 monoclonal antibodies",
    "CD‑52 monoclonal antibodies",
    "CGRP inhibitors",
    "COMT inhibitors",
    "Glitazones",
    "Meglitinides",
    "Glycylcyclines",
    "Glycopeptide antibacterials",
    "Oxazolidinone antibacterials",
    "Lincomycin antibacterials",
    "Nitrofuran antibacterials",
    "Beta‑lactamase inhibitors",
    "Cephalosporins (1st–4th gen)",
    "Penicillins (natural, amino, extended‑spectrum, resistant)",
    "Carbapenems",
    "Cephalosporin/β‑lactamase combos",
    "Aminoglycosides",
    "Macrolides",
    "Ketolides",
    "Quinolones",
    "Sulfonamides",
    "Aminosalicylates",
    "Cholinesterase inhibitors",
    "Cholinergic agonists",
    "Mast cell stabilizers",
    "Leukotriene modifiers",
    "CFTR potentiators/combinations",
    "Fatty acid derivative anticonvulsants",
    "Gamma‑aminobutyric acid analogs",
    "GABA reuptake inhibitors",
    "Dopaminergic antiparkinson agents",
    "Parasympathomimetic antimyasthenic agents",
    "Diagnostic radiopharmaceuticals",
    "Digestive enzymes",
    "Gallstone solubilizing agents",
    "Lipase inhibitors",
    "Category: Antiemetics – 5‑HT3 antagonists",
    "Category: Antiemetics – NK1 receptor antagonists",
    "Toxicologic agents (e.g., opioid antagonists)",
    "CNS stimulants",
    "Alpha‑glucosidase inhibitors",
    "Alpha‑blockers",
    "Aldosterone receptor antagonists",
    "Adrenergic uptake inhibitors (for ADHD)",
    "Agents for pulmonary hypertension",
    "Agents for hypertensive emergencies",
    "Anorexiants",
    "Anorectal preparations"
];

function getFromStore(storeName) {
    const items = JSON.parse(localStorage.getItem(storeName)) || [];
    //console.log(items);
    return items;
}

function saveToStore(storeName, item) {
    const items = JSON.parse(localStorage.getItem(storeName)) || [];
    items.push(item);
    //save back to store
    localStorage.setItem(storeName, JSON.stringify(items));
}

function setToStore(storeName, item) {
    localStorage.setItem(storeName, JSON.stringify(item));
}

function updateStore(storeName, item) {
    const items = JSON.parse(localStorage.getItem(storeName)) || [];
    const indx = items.findIndex((x) => x.id === item.id);
    if (indx < 0) {
        alert("Invalid Selected Item");
        return false;
    }

    items[indx] = item;
    //save back to store
    localStorage.setItem(storeName, JSON.stringify(items));
    return true;
}

function clearStore(storeName) {
    localStorage.setItem(storeName, JSON.stringify([]));
}



























//===================== Validations

// function isMobileNoValid(mobileNo) {
//   if (mobileNo === "" || mobileNo.length !== 11) {
//     alert("Kindly enter your Mobile Number");
//     return false;
//   }

//   if (mobileNo.length !== 11) {
//     alert("Invalid Mobile Number! Mobile Number must be 11 digits");
//     return false;
//   }

//   if (isNaN(mobileNo)) {
//     alert("Invalid Mobile Number! Mobile Number must be digits");
//     return false;
//   }

//   // if (!mobileNo.startsWith(0)) {
//   //   alert("Mobile Number must start from zero");
//   //   return false;
//   // }

//   const chkArry = ["020", "021", "070", "071", "080", "081", "090", "091"];

//   if (!chkArry.includes(mobileNo.substring(0, 3))) {
//     alert("Kindly enter a valid Nigeria Mobile Number");
//     return false;
//   }

//   return true;
// }

// function isEmailValid(email) {
//   if (email === "" || email.length < 5) {
//     alert("Empty / Invalid Email Address");
//     return false;
//   }

//   if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
//     alert("Invalid Email Address");
//     return false;
//   }
//   return true;
// }

// addDrugRegistration.js


document.addEventListener("DOMContentLoaded", function () {
    loadClassification();
    loadGrammage();
    loadNafdacApprove();
    loadStatus();
});

const stDrugName = document.getElementById("drugName");
const stDrugTitle = document.getElementById("drugTitle");
const stManufacturer = document.getElementById("manufacturer");
const stPrice = document.getElementById("price");
const stGrammage = document.getElementById("grammage");
const stNafdac = document.getElementById("nafdac");
const stStatus = document.getElementById("status");
const stClassify = document.getElementById("classify");


function loadClassification() {
    stClassify.innerHTML = "";
    const classifies = CLASSIFICATION || [];
    classifies.forEach((x, index) => {
        option = document.createElement("option");
        option.textContent = x;
        option.value = index;
        stClassify.appendChild(option);
    });
}

function loadGrammage() {
    stGrammage.innerHTML = "";
    const grammages = GRAMMAGES || [];
    grammages.forEach((x, index) => {
        option = document.createElement("option");
        option.textContent = x;
        option.value = index;
        stGrammage.appendChild(option);
    });
}

function loadNafdacApprove() {
    stNafdac.innerHTML = "";
    const nafdacs = NAFDAC || [];
    nafdacs.forEach((x, index) => {
        option = document.createElement("option");
        option.textContent = x;
        option.value = index;
        stNafdac.appendChild(option);
    });
}

function loadStatus() {
    stStatus.innerHTML = "";
    const statuss = STATUS || [];
    statuss.forEach((x, index) => {
        option = document.createElement("option");
        option.textContent = x;
        option.value = index;
        stStatus.appendChild(option);
    });
}

function addDrug() {
    const stDrugNames = stDrugName.value;
    const stDrugTitles = stDrugTitle.value;
    const stManufacturers = stManufacturer.value;
    const stPrices = stPrice.value;
    const stGrammages = stGrammage.value;
    const stNafdacs = stNafdac.value;
    const stStatuss = stStatus.value;
    const stClassifys = stClassify.value;


    if (stDrugNames === "") {
        alert("Kindly enter Drug-Name");
        return false;
    }

    if (stDrugNames.length < 2 || stDrugNames.length > 40) {
        alert(
            "Drug-Name is either too short or too long! Drug-Name must be between 2 and 40 characters"
        );
        return false;
    }

    if (stDrugTitles === "") {
        alert("Kindly enter Drug-Title");
        return false;
    }

    if (stDrugTitles.length < 2 || stDrugTitles.length > 30) {
        alert(
            "Your Drug-Title is either too short or too long! Drug-Title must be between 2 and 30 characters"
        );
        return false;
    }

    if (stManufacturers === "") {
        alert("Kindly enter the Drug-Manufacturer");
        return false;
    }

    if (stPrices === "") {
        alert("Price cannot be empty");
        return false;
    }

    if (stPrices <= 0) {
        alert('Price must be greater than 0(Zero)')
        return false;
    }

    if (stGrammages === "" || stGrammages === "0" || parseInt(stGrammages) < 1) {
        alert("Kindly Select Drug-Grammage");
        return false;
    }

    if (stNafdacs === "" || stNafdacs === "0" || parseInt(stNafdacs) < 1) {
        alert("Kindly Select Nafdac Approval");
        return false;
    }

    if (stStatuss === "" || stStatuss === "0" || parseInt(stStatuss) < 1) {
        alert("Kindly Select Drug-Status");
        return false;
    }

    if (stClassifys === "" || stClassifys === "0" || parseInt(stClassifys) < 1) {
        alert("Kindly Select Drug-Classification");
        return false;
    }

    if (
        stDrugNames.includes("0") ||
        stDrugNames.includes("1") ||
        stDrugNames.includes("2") ||
        stDrugNames.includes("3") ||
        stDrugNames.includes("4") ||
        stDrugNames.includes("5") ||
        stDrugNames.includes("6") ||
        stDrugNames.includes("7") ||
        stDrugNames.includes("8") ||
        stDrugNames.includes("9") ||
        stDrugNames.includes("!") ||
        stDrugNames.includes("@") ||
        stDrugNames.includes("#") ||
        stDrugNames.includes("$") ||
        stDrugNames.includes("%") ||
        stDrugNames.includes("^") ||
        stDrugNames.includes("&") ||
        stDrugNames.includes("*") ||
        stDrugNames.includes("(") ||
        stDrugNames.includes(")") ||
        stDrugNames.includes("_") ||
        stDrugNames.includes("-") ||
        stDrugNames.includes("=") ||
        stDrugNames.includes("+") ||
        stDrugNames.includes("]") ||
        stDrugNames.includes("[") ||
        stDrugNames.includes("{") ||
        stDrugNames.includes("}") ||
        stDrugNames.includes("'") ||
        stDrugNames.includes("?") ||
        stDrugNames.includes("/") ||
        stDrugNames.includes(">") ||
        stDrugNames.includes(",") ||
        stDrugNames.includes("<") ||
        stDrugNames.includes(";") ||
        stDrugNames.includes(":") ||
        stDrugNames.includes("\\") || // double backslash because \ is escape character
        stDrugNames.includes("|") ||
        stDrugNames.includes("`") ||
        stDrugNames.includes("~")
    ) {
        alert("Only Alphabet are allowed for Drug-Name")
        return false;
    }

        if (
        stDrugTitles.includes("0") ||
        stDrugTitles.includes("1") ||
        stDrugTitles.includes("2") ||
        stDrugTitles.includes("3") ||
        stDrugTitles.includes("4") ||
        stDrugTitles.includes("5") ||
        stDrugTitles.includes("6") ||
        stDrugTitles.includes("7") ||
        stDrugTitles.includes("8") ||
        stDrugTitles.includes("9") ||
        stDrugTitles.includes("!") ||
        stDrugTitles.includes("@") ||
        stDrugTitles.includes("#") ||
        stDrugTitles.includes("$") ||
        stDrugTitles.includes("%") ||
        stDrugTitles.includes("^") ||
        stDrugTitles.includes("&") ||
        stDrugTitles.includes("*") ||
        stDrugTitles.includes("(") ||
        stDrugTitles.includes(")") ||
        stDrugTitles.includes("_") ||
        stDrugTitles.includes("-") ||
        stDrugTitles.includes("=") ||
        stDrugTitles.includes("+") ||
        stDrugTitles.includes("]") ||
        stDrugTitles.includes("[") ||
        stDrugTitles.includes("{") ||
        stDrugTitles.includes("}") ||
        stDrugTitles.includes("'") ||
        stDrugTitles.includes("?") ||
        stDrugTitles.includes("/") ||
        stDrugTitles.includes(">") ||
        stDrugTitles.includes(",") ||
        stDrugTitles.includes("<") ||
        stDrugTitles.includes(";") ||
        stDrugTitles.includes(":") ||
        stDrugTitles.includes("\\") || // double backslash because \ is escape character
        stDrugTitles.includes("|") ||
        stDrugTitles.includes("`") ||
        stDrugTitles.includes("~")
    ) {
        alert("Only Alphabet are allowed for Drug-Title")
        return false;
    }

    //     const alphabets = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    // // Check each character in the name
    // for (let i = 0; i < name.length; i++) {
    //     if (!alphabets.includes(name[i])) {
    //         alert("Only alphabets are allowed!");
    //         return false;
    //     }
    // }

    // // Check if name is empty
    // if (name.length === 0) {
    //     alert("Name cannot be empty!");
    //     return false;
    // }

    // alert("Valid name: " + name);
    // return true;

    //       const chkArry = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "=", "+", "]", "[", "{", "}", "'", "?", "/", ">", ",", "<",
    //     ";", ":", "\", "|", "`", "~"]

    //   if (!chkArry.includes(mobileNo.substring(0, 3))) {
    //     alert("Kindly enter a valid Nigeria Mobile Number");
    //     return false;
    //   }

    //   return true;
    // }


    const store = getFromStore(DRUG_STORE_KEY);
    const obj = {
        id: store.length + 1,
        drugName: stDrugNames,
        drugTitle: stDrugTitles,
        manufacturer: stManufacturers,
        price: stPrices,
        grammageId: stGrammages,
        nafdacId: stNafdacs,
        statusId: stStatuss,
        classifyId: stClassifys,
    };

    saveToStore(DRUG_STORE_KEY, obj);
    alert(`${stDrugNames} ${stDrugTitles} was added successfully`);
    window.location.href = "../../drugRegistration.html";


}
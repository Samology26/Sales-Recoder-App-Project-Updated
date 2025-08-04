// drugRegistration.js


document.addEventListener("DOMContentLoaded", function () {
    loadDrugData();
});

const tbStudent = document.getElementById("tbStudent");
const tBody = document.querySelector("#tbStudent tbody");

function loadDrugData() {
    const data = getFromStore(DRUG_STORE_KEY);
    if (data.length < 1) return;
    const classification = CLASSIFICATION || [];
    const grammage = GRAMMAGES || [];
    const nafdac = NAFDAC || [];
    const statuss = STATUS || [];

    for (obj of data) {
        const newRow = tBody.insertRow();
        newRow.innerHTML =
            `<td> ${obj.id} </td>` +
            `<td> ${obj.drugName} </td>` +
            `<td> ${obj.drugTitle} </td>` +
            `<td> ${obj.manufacturer} </td>` +
            `<td> ₦${obj.price} </td>` +
            `<td> ${grammage[obj.grammageId]} </td>` +
            `<td> ${nafdac[obj.nafdacId]} </td>` +
            `<td> ${statuss[obj.statusId]} </td>` +
            `<td> ${classification[obj.classifyId]} </td>` +
            `<td><input type='button' value='Edit' onclick='editDrugItem(${obj.id})' class='w3-button w3-dark-grey'>` +
            ` <input type='button' onclick='removeDrugItem(${obj.id})' value='Remove' class='w3-button w3-red'></td>`;
    }
}

function showAddForm() {
    window.location.href = "../../addDrugRegistration.html";
}

function editDrugItem(id) {
    if (isNaN(id) || parseInt(id) < 1) {
        alert("Invalid Selection");
        return;
    }

    const data = getFromStore(DRUG_STORE_KEY);
    if (data.length < 1) {
        alert("Invalid / Unexpected Selection Encountered");
        return;
    }

    const selecteItems = data.filter((x) => x.id === parseInt(id));
    if (selecteItems === null || selecteItems.length < 1) {
        alert("Invalid Item Selection");
        return;
    }

    if (selecteItems.length !== 1) {
        alert("Unexpected matches to the Selected Item");
        return;
    }

    setToStore(SELECTED_DRUG_STORE_KEY, selecteItems[0]);
    window.location.href = "../../editDrugRegistration.html";
}

function removeDrugItem(id) {
    if (isNaN(id) || parseInt(id) < 1) {
        alert("Invalid Selection");
        return;
    }

    const data = getFromStore(DRUG_STORE_KEY);
    if (data.length < 1) {
        alert("Invalid / Unexpected Selection Encountered");
        return;
    }

    if (!confirm("The selected item would be deleted permanently! Are you sure?"))
        return;

    let selecteItems = data.filter((x) => x.id !== parseInt(id));
    if (selecteItems === null || selecteItems.length < 1) {
        selecteItems = [];
    }

    setToStore(DRUG_STORE_KEY, selecteItems);
    window.location.href = "../../drugRegistration.html";
}

function clearClassItems() {
    if (!confirm("All Items would be cleared permanently! Are you sure?")) return;
    clearStore(DRUG_STORE_KEY);
    window.location.href = "../../drugRegistration.html";
}
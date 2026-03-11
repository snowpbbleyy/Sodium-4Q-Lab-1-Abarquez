function validateForm() {

let buyerName = document.forms["checkout"]["foodQueen"].value;
buyerName = buyerName.trim();
document.forms["checkout"]["foodQueen"].value = buyerName;

if (buyerName === "") {
    alert("BRO BE SERIOUS");
    return false;
}

return true;
}
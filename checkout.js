const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {

let foodQueen = PARAMS.get("foodQueen");
let cupcakes = parseInt(PARAMS.get("cupcake")) || 0;
let munchkins = parseInt(PARAMS.get("munchkin")) || 0;
let money = parseInt(PARAMS.get("money")) || 0;

let cupcakePrice = 55;
let munchkinPrice = 15;

let totalCupcake = cupcakes * cupcakePrice;
let totalMunchkin = munchkins * munchkinPrice;

let total = totalCupcake + totalMunchkin;
let change = money - total;

document.getElementById("name").innerText =
`Hello, ${foodQueen}!`;

document.getElementById("eating").innerText =
`You bought ${cupcakes} cupcakes.`;

document.getElementById("food").innerText =
`You bought ${munchkins} munchkins.`;

document.getElementById("abc").innerText =
`Total cost is $${total}.`;

document.getElementById("def").innerText =
`Your change is $${change}. Thank you, come again!`;

}
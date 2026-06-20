const BASE_URL =
"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

  let dropdowns = document.querySelectorAll("#info select");
const buttons = document.querySelector("#btn");
let fromCurr = document.querySelector("#from1 select");
let toCurr = document.querySelector("#to1 select");
let msg = document.querySelector("#result");
for (let select of dropdowns){

for(let currCode in countryList ) {

let newOption = document.createElement("option");
newOption.innerText = currCode;
newOption.value = currCode;
if(select.id == "match1" && currCode == "USD"){
newOption.selected = true;
}
else if 

(select.id == "match2" && currCode == "INR"){
newOption.selected = true;
}

select.appendChild(newOption);

select.addEventListener("change", function(event) {
updateFlag(event.target);

});


}

}


function updateFlag(event){
let currCode = event.value;
let countryCode = countryList[currCode];

let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

let img = event.parentElement.querySelector("img");

img.src = newSrc;



}

buttons.addEventListener("click" , async(event)=>{
event.preventDefault ();

let amount = document.querySelector("#signup input" );
let amtVal = amount.value;

if(amtVal == ""|| amtVal<1){


amtVal = 1;
amount.value = "1";

}

const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
let response = await fetch(URL);
let data = await response.json();

let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
console.log(rate);


let finalAmt = amtVal * rate;
msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmt}${toCurr.value}`;
});


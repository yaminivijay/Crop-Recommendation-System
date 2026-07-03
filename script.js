function recommendCrop(){

let n = parseFloat(document.getElementById("nitrogen").value);
let p = parseFloat(document.getElementById("phosphorus").value);
let k = parseFloat(document.getElementById("potassium").value);
let temp = parseFloat(document.getElementById("temperature").value);
let humidity = parseFloat(document.getElementById("humidity").value);
let ph = parseFloat(document.getElementById("ph").value);
let rainfall = parseFloat(document.getElementById("rainfall").value);

let crop="";

if(temp>=20 && temp<=30 && humidity>=70 && ph>=6 && ph<=7 && rainfall>=100){
    crop="🌾 Rice";
}
else if(temp>=18 && temp<=28 && ph>=6 && ph<=7.5){
    crop="🌾 Wheat";
}
else if(temp>=25 && temp<=35 && rainfall<100){
    crop="🌽 Maize";
}
else if(temp>=25 && humidity>=60){
    crop="🌱 Cotton";
}
else if(temp>=21 && rainfall>=80){
    crop="🥜 Groundnut";
}
else{
    crop="❌ No Suitable Crop Found";
}

document.getElementById("result").innerHTML="Recommended Crop: "+crop;

}
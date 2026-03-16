function calculateFootprint(){

let car=document.getElementById("car").value;
let meat=document.getElementById("meat").value;
let energy=document.getElementById("energy").value;

let footprint=(car*0.21)+(meat*2)+(energy*0.5);

document.getElementById("result").innerHTML=
"Your estimated carbon footprint: "+footprint.toFixed(2)+" kg CO2/day";

let suggestion="";

if(car>20){
suggestion+="Use public transport or cycle.<br>";
}

if(meat>7){
suggestion+="Reduce meat consumption.<br>";
}

if(energy>10){
suggestion+="Turn off unused appliances.<br>";
}

if(suggestion===""){
suggestion="Great job! Your habits are eco-friendly.";
}

document.getElementById("suggestion").innerHTML=suggestion;

}
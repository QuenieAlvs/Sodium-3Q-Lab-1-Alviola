
const E = 2.7182818;
const R = 8.4611*10^-5;
function calculateRateofGrowth(){
     let initialPopulation = Number(document.getElementById("input-initialPopulation").value);
     let time = Number(document.getElementById("input-time").value);
     let Growth = initialPopulation*E^R*time;

     let output = `The Rate of Growth is ${Growth}`;
    document.getElementById("RateOfGrowth-result").innerText = output;
}
const celsiusField = document.querySelector("#celsius");
const degree = document.querySelector("#degree");
const convertBtn = document.querySelector("#convert-btn");
const tempType = document.querySelector("#temp-type");

window.addEventListener("load",()=>{
    degree.value = "";
    celsiusField.innerHTML = "";
})

convertBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    convertToCelsius();
})
function convertToCelsius(){
    let inputValue = degree.value;

    if(tempType.value === "Farenheit"){
        const FarenheitToCelsius = (inputValue-32)+(5/9);
        celsiusField.innerHTML = `${FarenheitToCelsius.toFixed(3)} &deg;c`;
    }
    else if(tempType.value === "Kelvin"){
        const KelvinToCelsius = inputValue - 273.15;
        celsiusField.innerHTML = `${KelvinToCelsius.toFixed(3)} &deg;c`;
    }
}
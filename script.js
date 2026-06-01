function convertTemperature() {
    let temp = parseFloat(document.getElementById("temp").value);
    let conversion = document.getElementById("conversion").value;
    let result = document.getElementById("result");

    if (isNaN(temp)) {
        result.innerHTML = "Please enter a valid temperature.";
        return;
    }

    if (conversion === "CtoF") {
        let fahrenheit = (temp * 9 / 5) + 32;
        result.innerHTML = `${temp} °C = ${fahrenheit.toFixed(2)} °F`;
    } else {
        let celsius = (temp - 32) * 5 / 9;
        result.innerHTML = `${temp} °F = ${celsius.toFixed(2)} °C`;
    }
}
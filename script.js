
function convertToFahrenheit() {
    const celsius = document.getElementById("celsius").value;
    const fahrenheit = (celsius * 9/5) + 32;

    // ✅ TODO: Update result with Fahrenheit value rounded to 2 decimal places
    document.getElementById("result").textContent = `Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
}

function convertToCelsius() {
    const fahrenheit = document.getElementById("fahrenheit").value;
    const celsius = (fahrenheit - 32) * 5/9;

    // ✅ TODO: Update result with Celsius value rounded to 2 decimal places
    document.getElementById("result").textContent = `Celsius: ${celsius.toFixed(2)} °C`;
}

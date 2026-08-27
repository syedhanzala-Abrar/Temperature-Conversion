const celsiusToFahrenheit = (celsius) => {
    const fahrenheit = (celsius * 9 / 5) + 32;

    return fahrenheit;
};

const fahrenheitToCelsius = (fahrenheit) => {
    const celsius = (fahrenheit - 32) * 5 / 9;

    return celsius;
};

const formatTemperature = (value, unit) => {
    return `${value} ${unit}`;
};


console.log(celsiusToFahrenheit(20));
console.log(fahrenheitToCelsius(68));

console.log(formatTemperature(77, "F"));
console.log(formatTemperature(20, "C"));
let celcius = 1;
const suhu = {
    kelvin: celcius + 273.15,
    fahreinheit: (celcius * 9/5) + 32,
    reaumur: celcius * 4/5
}

console.log(suhu.kelvin + " " + "kelvin");
console.log(suhu.fahreinheit + " " + "Fahreinheit");
console.log(suhu.reaumur + " " + "Reaumur");
let celcius = 2;
let suhu ="kelvin"
const rumus = {
    kelvin: celcius + 273.15,
    fahrenheit: (celcius * 9/5) + 32,
    reaumur: celcius * 4/5
}
if (pilih === "kelvin") {
    console.log(rumus.kelvin + " " + "kelvin");
} else if (pilih === "fahrenheit"){
    console.log(rumus.fahrenheit + " " + "Fahrenheit"); 
} else if (pilih === "reaumur"){
    console.log(rumus.reaumur + " " + "Reaumur");
} else{
    console.log("Suhu tidak ada")
}
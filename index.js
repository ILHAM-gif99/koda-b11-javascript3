let celcius = 2 ;
let suhu ="kelvin"
const rumus = {
    kelvin: celcius + 273.15,
    fahrenheit: (celcius * 9/5) + 32,
    reaumur: celcius * 4/5
}
switch(suhu){
    case "kelvin":
        console.log(rumus.kelvin+" " +"kelvin")
        break;
    case "fahrenheit":
        console.log(rumus.fahrenheit +" " +"fahrenheit")
        break;
    case "reaumur":
        console.log(rumus.reaumur +" " +"reaumur")
        break;
    default:
        console.log("Suhu tidak ada")
}
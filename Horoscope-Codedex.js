let userMonth = 3;
let randomNumber = Math.floor(Math.random()* 5) + 1;

if(userMonth == 1) {
    console.log("Capricorn");
} else if (userMonth == 2) {
    console.log("Aquarius");
} else if (userMonth == 3) {
    console.log("Pisces");
} else if (userMonth == 4) {
    console.log("Aries");
} else if (userMonth == 5) {
    console.log("Taurus");
} else if (userMonth == 6) {
    console.log("Gemini");
} else if (userMonth == 7) {
    console.log("Cancer");
} else if (userMonth == 8) {
    console.log("Leo");
} else if (userMonth == 9) {
    console.log("Virgo");
} else if (userMonth == 10) {
    console.log("Libra");
} else if (userMonth == 11) {
    console.log("Scorpio");
} else if (userMonth == 12) {
    console.log("Sagittarius");
} else {
    console.log("Invalid");
}

console.log("Here's your Fortune");
if (randomNumber == 1) {
    console.log("You will encounter a surprising opportunity soon.");
} else if (randomNumber == 2) {
    console.log("A challenge today will turn into a success tomorrow.");
} else if (randomNumber == 3) {
    console.log("Someone close to you has good news to share.");
} else if (randomNumber == 4) {
    console.log("Trust your instincts — they will guide you well.");
} else if (randomNumber == 5) {
    console.log("A new connection will bring positive energy into your life.");
}

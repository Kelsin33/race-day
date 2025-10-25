var raceNumber = Math.floor(Math.random() * 1000);
var earlyBird = true;
var age = 55;

if (age > 18 && earlyBird) {
  raceNumber += 1000;
}

if (age > 18 && earlyBird) {
    console.log("Your race number is " + raceNumber +" and your race time will be at 9:30 am.");
} else if (age > 18 && !earlyBird) {
    console.log("Your race number is " + raceNumber +" race time will be at 11:00 am.");
} else if (age < 18) {
    console.log("Your race number is " + raceNumber +". Youth registrants run at 12:30 pm (regardless of registration).");
}

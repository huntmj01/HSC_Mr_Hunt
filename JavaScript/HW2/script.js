/* =========================================================
   Basic JS Instructions 📜
   A number variable
   A string variable
   A boolean variable
   An array variable
   A statement with one or more comparison operators
   A statement with one or more logical operators
   A statement with one or more arithmetic operators
   A statement with one or more string operators
   An array variable reassignment
   ========================================================= */

// Variables
var today = new Date();
var hourNow = today.getHours();		// Number variable
var greeting = '';					// String variable
var displayGreeting = true;			// Boolean variable

// Comparison and Logical Operators
if (hourNow > 18) {					// > is a Comparison Operator
	greeting = 'Good evening,';
} else if (hourNow > 12) {
	greeting = 'Good afternoon,';
} else if (hourNow >= 5 && hourNow <= 12) {	// && is a Logical Operator
	greeting = 'Good morning,';
} else {
	greeting = 'Hello,';
}

if (displayGreeting) {
	document.write(greeting);
}

// Arithmetic and String Operators
var displayWeather = true;
var degreesCelsius = 27;
var degreesFarenheit = degreesCelsius * (9/5) + 32; // * and / are Arithmetic Operators

if (displayWeather) {
	document.write('<br>It is currently ' + degreesFarenheit + ' degrees Fahrenheit.'); // + is a String Operator
}

// Arrays
var skyConditions = ['Sunny', 'Rainy', 'Cloudy']; // Array variable

document.write('<br>Today it is ' + skyConditions[0]);
document.write('<br>Tomorrow it will be ' + skyConditions[1]);
document.write('<br>Next week it will be ' + skyConditions[2]);

skyConditions[2] = 'Snowy';	// Array variable reassignment

document.write('<br>The following week it will be ' + skyConditions[2]);
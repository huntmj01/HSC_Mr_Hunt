/* =========================================================
   Functions and Methods 🔧
   A function with no parameters
   A function with one or more parameters
   An IIFE (Immediately Invoked Function Expression)
   ========================================================= */

			//Header Message
var message = 'A Day at the Studio...';

function updateHeader() {
	var header = document.getElementById('header');
	header.textContent = message;
}

updateHeader();

			//Paragraph Message
var paragraphMessage = '"Come on guys!" yelled the exasperated director of the CBA evening news report, "We need more emotion in that! We\'re talking about explosions and car chases here, not bean counting! Alright, back from commercials in five... "And that is the sad ending of the crime of the century. Now, to Ms. Tonnerre with the evening\'s forecast:...';

function updateParagraph() {
	var paragraph = document.getElementById ('paragraph');
	paragraph.textContent = paragraphMessage;
}

updateParagraph();

			//Weather Stuff
function calculateFarenheit (degreesCelsius) {
	return degreesCelsius * (9/5) + 32;
}

var degreesCelsius = 27;

var degreesFarenheit = calculateFarenheit(degreesCelsius);

function updateTemp() {
	var temp = document.getElementById('temp');
	temp.textContent = degreesFarenheit + ' degrees';
}

updateTemp();

			//Area of house don't ask why this is here I don't know either :D
var area = (function() {
	var width = 30;
	var height = 40;
	return width * height;
}());

var areaElement = document.getElementById('area');
areaElement.textContent = 'The area of my house is ' + area + ' sq ft';
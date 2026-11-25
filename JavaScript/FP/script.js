/* =========================================================
   JavaScript Final Project
   A summation of Homework 2 through Homework 10.
   The file has nine sections, one per homework, in order.
   Each section starts with that homework's requirements.
   ========================================================= */


/* =========================================================
   HW2 - Basic JS Instructions 📜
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

var greetingElement = document.getElementById('greeting');

var today = new Date();				// Date variable
var hourNow = today.getHours();		// Number variable
var greeting = '';					// String variable
var displayGreeting = true;			// Boolean variable

if (hourNow > 18) {					// > is a Comparison Operator, everything inside the ( ) is called an expreesion, the full line is called a statement
	greeting = 'Good evening,';
} else if (hourNow > 12) {
	greeting = 'Good afternoon,';
} else if (hourNow >= 5 && hourNow <= 12) {	// && is a Logical Operator, too early (before 5am) for a good morning
	greeting = 'Good morning,';
} else {
	greeting = 'Hello,';
}

if (displayGreeting) {
	greetingElement.innerHTML += greeting;
}

var displayWeather = true;
var degreesCelsius = 27;
var degreesFarenheit = degreesCelsius * (9/5) + 32; // * and / are Arithmetic Operators, everything right of the = is called an expression, the full line is called a statement

if (displayWeather) {
	greetingElement.innerHTML += '<br>It is currently ' + degreesFarenheit + ' degrees Fahrenheit.'; // String Operators, + is used to concatenate strings
}

var skyConditions = ['Sunny', 'Rainy', 'Cloudy']; // Array variable

greetingElement.innerHTML += '<br>Today it is ' + skyConditions[0];
greetingElement.innerHTML += '<br>Tomorrow it will be ' + skyConditions[1];
greetingElement.innerHTML += '<br>Next week it will be ' + skyConditions[2];

skyConditions[2] = 'Snowy';

greetingElement.innerHTML += '<br>The following week it will be ' + skyConditions[2];


/* =========================================================
   HW3 - Functions and Methods 🔧
   A function with no parameters
   A function with one or more parameters
   An IIFE (Immediately Invoked Function Expression)
   ========================================================= */

			//Header Message
var message = 'A Day at the Studio...';

function updateHeader() {
	var header = document.getElementById('studio-header');
	header.textContent = message;
}

updateHeader();

			//Paragraph Message
var paragraphMessage = '"Come on guys!" yelled the exasperated director of the CBA evening news report, "We need more emotion in that! We\'re talking about explosions and car chases here, not bean counting! Alright, back from commercials in five... "And that is the sad ending of the crime of the century. Now, to Ms. Tonnerre with the evening\'s forecast:...';

function updateParagraph() {
	var paragraph = document.getElementById ('studio-paragraph');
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


/* =========================================================
   HW4 - Objects Part 1 📦
   An object written using literal notation that contains:
   - A string
   - A number
   - A boolean
   - An array
   - A function
   An object written using constructor notation that contains:
   - A string
   - A number
   - A boolean
   - An array
   - A function
   The removal of a property on an object
   The updating of the value of a property on an object
   ========================================================= */

// literal notation
// (HW5 replaces caseStudies with an array of case study objects.)
var pageInfo = {
	title: 'Case Studies',											// string
	description: 'This page details different case studies for Principled Software Solutions.',
	pageNumber: 1,													// number
	isPublished: true,												// boolean
	caseStudies: ['MapAuthority', 'Do it Best - Rebate Team'],		// array
	caseStudyCount: function () {									// function
		return this.caseStudies.length;
	}
};

var pageBreak = '<br><br>';
var header = document.getElementById('case-header');
var paragraph = document.getElementById('case-paragraph');
var div = document.getElementById('case-div');

var pageTitle = pageInfo.title;
var caseStudyCount = pageInfo.caseStudyCount();

var caseCount = document.getElementById('case-count');
caseCount.textContent = 'The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies';

var footer = document.getElementById('footer');
var publishStatus = 'Draft';

if (pageInfo.isPublished) {
	publishStatus = 'Published';
}

footer.textContent = 'Page ' + pageInfo.pageNumber + ' | ' + publishStatus;

// constructor notation
// Describes the blog post further down the page.
var blogPost = new Object();

blogPost.title = 'Homeschooling Web Design: No Experience Needed';		// string
blogPost.year = 2025;													// number
blogPost.isPublished = true;											// boolean
blogPost.sections = [													// array
	'From Desktop Apps to Web Apps',
	'Why Start with Web Development?',
	'What Exactly Are HTML, CSS, and JavaScript?'
];
blogPost.sectionCount = function () {									// function
	return this.sections.length;
};

var blogTitle = document.getElementById('blog-title');
var postSummary = document.getElementById('post-summary');

blogTitle.textContent = blogPost.title;

if (blogPost.isPublished) {
	postSummary.textContent = 'Published in ' + blogPost.year + ' | ' + blogPost.sectionCount() + ' sections';
} else {
	postSummary.textContent = 'Draft';
}

// Updating an object
pageInfo.title = 'Principled Software Solutions Case Studies';
header.textContent = pageInfo.title;

pageInfo['description'] = 'This page details Principled Software Solutions case studies.';
paragraph.textContent = pageInfo.description;

// Removing a property
// The paragraph keeps the description; the result of the delete is shown below it.
delete pageInfo.description;
var deleteResult = document.getElementById('delete-result');
deleteResult.textContent = 'After deleting it, pageInfo.description is ' + pageInfo.description;


/* =========================================================
   HW5 - Objects Part 2 🧩
   An object within an array within an object that contains:
   - A string
   - A number
   - A boolean
   - An array
   Calls to methods on the document object model to display the properties of the object created above to the web page
   Calls to two or more methods on the Global String Object
   Calls to two or more methods on the Global Number Object
   Calls to two or more methods on the Global Math Object
   Calls to two or more methods on the Global Date Object
   ========================================================= */

// An object within an array within an object
pageInfo.caseStudies = [
	{
		title: 'MapAuthority',											// string
		description: 'I partnered with Redesigned Retail to embark on a two year project to build a website designed to allow suppliers to monitor and enforce Amazon pricing among their retailers. As the sole developer, I built the entire site from the ground up, including setting up the full end-to-end cloud architecture. The result was a robust, scalable solution that met the client\'s needs and exceeded their expectations.',
		quote: '"Matt delivered an exceptional product that exceeded our expectations. His ability to bridge the gap between stakeholders like myself and the complexities of technology is truly unparalleled." - Kyle H., Owner of Redesigned Retail and MapAuthority',
		hasQuote: true,													// boolean
		durationMonths: 24,												// number
		technologiesLearned: ['C#', '.NET Core', 'Vue 3']				// array
	},
	{
		title: 'Do it Best - Rebate Team',
		description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
		hasQuote: false,
		durationMonths: 6,
		technologiesLearned: ['C#', '.NET Core', 'Aurelia', 'MSSQL']
	}
];

var globalObjects = document.getElementById('global-objects');

// Math Object
var pi = Math.PI;
var randomIndex = Math.floor(Math.random() * pageInfo.caseStudyCount());
var featured = pageInfo.caseStudies[randomIndex];

// Document Object Model: display the featured case study's properties
// (HW6 displays every case study in full.)
globalObjects.innerHTML = 'Featured case study: ' + featured.title
	+ '<br>Project length: ' + featured.durationMonths + ' months'
	+ '<br>Has a client quote: ' + featured.hasQuote
	+ '<br>Technologies learned: ' + featured.technologiesLearned;

globalObjects.innerHTML += pageBreak + pi;
globalObjects.innerHTML += pageBreak + 'Pi rounded: ' + Math.round(pi);

// String Object
header.textContent = pageInfo.title.toUpperCase();
globalObjects.innerHTML += pageBreak + pageInfo.title.toLowerCase();

// Number Object
var number = 10.2366;

globalObjects.innerHTML += pageBreak + number;
globalObjects.innerHTML += pageBreak + number.toFixed(2);
globalObjects.innerHTML += pageBreak + number.toPrecision(3);
globalObjects.innerHTML += pageBreak + number.toString() + ' (as a string)';

// Date Object
var today = new Date();

globalObjects.innerHTML += pageBreak + 'Page loaded on ' + today.toDateString();
footer.textContent += ' | Copyright ' + today.getFullYear();

// Browser Object Model
greetingElement.innerHTML += '<br>You are viewing this page on a screen that is ' + window.screen.width + ' pixels wide.';

// window.open runs when the "Visit principledsoftware.net" button is clicked
var visitButton = document.getElementById('visit');
visitButton.onclick = function () {
	window.open('https://principledsoftware.net');
};

// window.alert runs when the contact form has a valid email (see validateEmail in HW10)


/* =========================================================
   HW6 - Decisions/Loops Part 1 🤔
   A for loop that iterates over an array
   A while loop that iterates over an array
   A do while loop that iterates over an array
   ========================================================= */

var count = pageInfo.caseStudyCount();

// The for loop lists the case study titles after the count from HW4
caseCount.textContent += ': ';

for (var i = 0; i < count; i++) {
	caseCount.textContent += pageInfo.caseStudies[i].title;

	if (i < count - 1) {
		caseCount.textContent += ' and ';
	}
}

// The while loop builds each case study
var i = 0;

while (i < count) {
	buildCaseStudy(i);
	i++;
}

function buildCaseStudy(index) {
	div.innerHTML += pageBreak + pageInfo.caseStudies[index].title;
	div.innerHTML += pageBreak + pageInfo.caseStudies[index].description;

	if (pageInfo.caseStudies[index].hasQuote == true) {
		div.innerHTML += pageBreak + pageInfo.caseStudies[index].quote;
	}

	div.innerHTML += pageBreak + 'Project length: ' + pageInfo.caseStudies[index].durationMonths + ' months';

	div.innerHTML += pageBreak
	+ 'Technologies learned: ';

	// The do while loop lists each technology
	var i = 0;
	do {
		div.innerHTML
		+= pageInfo.caseStudies[index].technologiesLearned[i]
		+ ', ';

		i++;
	} while (i < pageInfo.caseStudies[index].technologiesLearned.length)
}


/* =========================================================
   HW7 - Decisions/Loops Part 2 🔄
   Comparison Operators
   - ==
   - !=
   - ===
   - !==
   - >
   - <
   - >=
   - <=
   Logical Operators
   - &&
   - ||
   - !
   An if else statement
   A switch statement
   ========================================================= */

// Comparison Operators

if (count == '2') {
    div.innerHTML += pageBreak + 'Case study count is equal to 2';
}

if (count != '2') {
    div.innerHTML += pageBreak + 'Case study count is not equal to 2';
}

if (count === '2') {
    div.innerHTML += pageBreak + 'Case study count is strict equal to 2';
}

if (count !== '2') {
    div.innerHTML += pageBreak + 'Case study count is not strict equal to 2';
}

if (count > 2) {
    div.innerHTML += pageBreak + 'Case study count is greater than 2';
}

if (count < 2) {
    div.innerHTML += pageBreak + 'Case study count is less than 2';
}

if (count >= '2') {
    div.innerHTML += pageBreak + 'Case study count is greater than or equal to 2';
}

if (count <= '2') {
    div.innerHTML += pageBreak + 'Case study count is less than or equal to 2';
}

// Logical Operators

if (count !== '2' && count > 2) {
    div.innerHTML += pageBreak + 'Case study is not strict equal to 2 and is greater than 2';
} else {
    div.innerHTML += pageBreak + 'Case study is strict equal to 2 and is less than or equal to 2';
}

if (count !== '2' || count > 2) {
    div.innerHTML += pageBreak + 'Case study is not strict equal to 2 or is greater than 2';
}

if (!(count === '2')) {
    div.innerHTML += pageBreak + 'Case study is not strict equal to 2';
}

// Switch Satement
var date = new Date();
var day = date.getDay();

switch (day) {
    case 0:
        div.innerHTML += pageBreak + 'Today is Sunday';
        break;
    case 1:
        div.innerHTML += pageBreak + 'Today is Monday';
        break;
    case 2:
        div.innerHTML += pageBreak + 'Today is Tuesday';
        break;
    case 3:
        div.innerHTML += pageBreak + 'Today is Wednesday';
        break;
    case 4:
        div.innerHTML += pageBreak + 'Today is Thursday';
        break;
    case 5:
        div.innerHTML += pageBreak + 'Today is Friday';
        break;
    case 6:
        div.innerHTML += pageBreak + 'Today is Saturday';
        break;
}


/* =========================================================
   HW8 - DOM Part 1 🌐
   DOM methods
   - getElementById
   - getElementsByClassName
   - getElementsByTagName
   - querySelector
   DOM element properties
   - nextElementSibling
   - previousElementSibling
   - firstElementChild
   - lastElementChild
   - textContent
   - innerHTML
   ========================================================= */

// Post info: counts paragraphs and list items, and names the first section
var postInfo = document.getElementById('post-info');

var section1 = document.getElementById('s1');
var paragraphs = document.getElementsByClassName('paragraph');
var listItems = document.getElementsByTagName('li');

postInfo.innerHTML = 'This post has ' + paragraphs.length + ' paragraphs and '
	+ listItems.length + ' list items. It starts with "' + section1.textContent + '"';

// Table of contents: label where to start and what comes next
var ulListItem = document.querySelector('ul>li');
var prevItem = ulListItem.previousElementSibling;
var nextItem = ulListItem.nextElementSibling;

if (prevItem == null) {
	ulListItem.innerHTML += ' (start here)';
}

nextItem.innerHTML += ' (up next)';

// Applications list: update the first item and bold the last item
var list = document.getElementsByTagName('ul')[1];
var firstItem = list.firstElementChild;
var lastItem = list.lastElementChild;
firstItem.textContent = 'Updated text';
lastItem.innerHTML = '<b>' + lastItem.textContent + '</b>';

for (var i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = pageBreak + paragraphs[i].textContent;
}


/* =========================================================
   HW9 - DOM Part 2 📄
   DOM methods
   - createElement
   - createTextNode
   - appendChild
   - removeChild
   - hasAttribute
   DOM element properties
   - className
   ========================================================= */

// adding/removing elements
var list = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
list.appendChild(newListItem);

var firstItem = list.firstElementChild;
var removedItem = list.removeChild(firstItem);

// removeChild returns the removed item, so the item HW8 updated can be
// added back at the end of the list instead of disappearing.
list.appendChild(removedItem);

// attribute nodes

// Named blogHeader so it doesn't replace the Case Studies header variable from HW4.
var blogHeader = document.querySelector('h2');
if (blogHeader.hasAttribute('class')) {
	var attr = blogHeader.getAttribute('class');

	blogHeader.className = 'header-color-red';

	// Hovering over the heading shows its original class
	blogHeader.title = 'Original class: ' + attr + '. Click to remove the class.';
}

// Clicking the red heading removes its class, which turns it back to black
blogHeader.onclick = function () {
	blogHeader.removeAttribute('class');
};


/* =========================================================
   HW10 - Events ⚡
   DOM Event Handlers
   - onblur
   - onclick
   Event Listener without parameters
   Event Listener with parameters
   ========================================================= */

var firstNameInput, lastNameInput, emailInput,
	messageInput, sendButton, errorElement;

firstNameInput = document.getElementById('first');
lastNameInput = document.getElementById('last');
emailInput = document.getElementById('email');
messageInput = document.getElementById('message');
sendButton = document.getElementById('send');
errorElement = document.getElementById('error');

// DOM Event Handlers

function validateFirstName() {
	if (firstNameInput.value == '') {
		errorElement.innerHTML += '<br>First name must have at least one character';
	}
}

function validateEmail(e) {
	if (!emailInput.value.includes('@')) {
		errorElement.innerHTML += '<br>Email field must contain a valid email';
	} else {
		window.alert('Thanks for reaching out, ' + firstNameInput.value + '!');	// HW5: window.alert
	}
	e.preventDefault();
}

firstNameInput.onblur = validateFirstName;
sendButton.onclick = validateEmail;

// Event Listeners

function validateLastName() {
	if (lastNameInput.value == '') {
		errorElement.innerHTML += '<br>Last name must have at least one character';
	}
}

lastNameInput.addEventListener('blur', validateLastName, false);

// Event Listeners with Parameters

function validateMessage(minLength) {
	if (messageInput.value.length < minLength) {
		errorElement.innerHTML += '<br>Message must have more than 5 characters';
	}
}

messageInput.addEventListener('blur', function () {
	var minLength = 5;
	validateMessage(minLength);
}, false);

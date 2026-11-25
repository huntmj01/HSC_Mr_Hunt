/* =========================================================
   JavaScript Final Project
   A summation of Homework 2 through Homework 10.
   Each block below is labeled with the homework it came from.
   ========================================================= */


// =========================================================
// HW2: Variables, Operators, and Arrays
// =========================================================

// Originally used document.write; now writes into the greeting div.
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


// =========================================================
// HW3: Functions
// =========================================================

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
	var temp = document.getElementById('temp'); // Fix: temp was never defined in HW3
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


// =========================================================
// Case Studies data (shared by HW4 - HW7)
// =========================================================

// This is the HW6 version of pageInfo, the most complete one.
var pageInfo = {
	title: 'Case Studies',											// string
	description: 'This page details different case studies for Principled Software Solutions.',
	pageNumber: 1,													// number
	isPublished: true,												// boolean
	caseStudies: [													// array
		{
			title: 'MapAuthority',
			description: 'I partnered with Redesigned Retail to embark on a two year project to build a website designed to allow suppliers to monitor and enforce Amazon pricing among their retailers. As the sole developer, I built the entire site from the ground up, including setting up the full end-to-end cloud architecture. The result was a robust, scalable solution that met the client\'s needs and exceeded their expectations.',
			quote: '"Matt delivered an exceptional product that exceeded our expectations. His ability to bridge the gap between stakeholders like myself and the complexities of technology is truly unparalleled." - Kyle H., Owner of Redesigned Retail and MapAuthority',
			hasQuote: true,
			durationMonths: 24,
			technologiesLearned: ['C#', '.NET Core', 'Vue 3']
		},
		{
			title: 'Do it Best - Rebate Team',
			description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
			hasQuote: false,
			durationMonths: 6,
			technologiesLearned: ['C#', '.NET Core', 'Aurelia', 'MSSQL']
		}
	],
	caseStudyCount: function () {									// function
		return this.caseStudies.length;
	}
};

var pageBreak = '<br><br>';
var header = document.getElementById('case-header');
var paragraph = document.getElementById('case-paragraph');
var div = document.getElementById('case-div');


// =========================================================
// HW4: Objects
// =========================================================

var pageTitle = pageInfo.title;
var caseStudyCount = pageInfo.caseStudyCount();

var caseCount = document.getElementById('case-count');
caseCount.textContent = 'The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies';
// (pageNumber and isPublished are shown in the footer at the bottom of this file)

header.textContent = pageTitle;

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

setTimeout(() => {
	header.textContent = pageInfo.title;
}, 3000);

pageInfo['description'] = 'This page details Principled Software Solutions case studies.';
paragraph.textContent = pageInfo.description;

// The HW4 "delete" demo is at the very end of the Case Studies code,
// so the rest of the page can still use pageInfo.description.


// =========================================================
// HW5: Browser Object Model, Document Object Model, Global Objects
// =========================================================

// Browser Object Model

greetingElement.innerHTML += '<br>You are viewing this page on a screen that is ' + window.screen.width + ' pixels wide.';

// window.open runs when the "Visit principledsoftware.net" button is clicked
var visitButton = document.getElementById('visit');
visitButton.onclick = function () {
	window.open('https://principledsoftware.net');
};

// window.alert runs when the contact form has a valid email (see validateEmail in HW10)

// Global Objects

// String Object
// Uses pageTitle (the original title) so that HW4's 3 second title update still shows.
header.textContent = pageTitle.toUpperCase();


// =========================================================
// HW6: Loops
// =========================================================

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

	var i = 0;
	do {
		div.innerHTML
		+= pageInfo.caseStudies[index].technologiesLearned[i]
		+ ', ';

		i++;
	} while (i < pageInfo.caseStudies[index].technologiesLearned.length)
}


// =========================================================
// HW5 (continued): String, Number, and Math Objects
// =========================================================

// String Object
div.innerHTML += pageBreak + pageTitle.toLowerCase();

// Number Object
var number = 10.2366;

div.innerHTML += pageBreak + number;
div.innerHTML += pageBreak + number.toFixed(2);
div.innerHTML += pageBreak + number.toPrecision(3);
div.innerHTML += pageBreak + number.toString() + ' (as a string)';

// Math Object
var pi = Math.PI;

div.innerHTML += pageBreak + pi;
div.innerHTML += pageBreak + 'Pi rounded: ' + Math.round(pi);

var randomIndex = Math.floor(Math.random() * count);
div.innerHTML += pageBreak + 'Featured case study: ' + pageInfo.caseStudies[randomIndex].title;


// =========================================================
// HW7: Comparison Operators, Logical Operators, Switch Statements
// =========================================================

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

// Comparing two expressions (moved here from HW7's earlier draft)

var fudgeFactor = 1;

if ((count + fudgeFactor) > (1 + 1)) {
    div.innerHTML += pageBreak + 'Case study count with fudge factor is greater than 2';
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
var day = date.getDay(); // Fix: was day.getDay(), which crashed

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


// =========================================================
// HW4 (continued): Deleting a property
// =========================================================

// This runs last so the Case Studies paragraph keeps its text.
delete pageInfo.description;
div.innerHTML += pageBreak + 'After deleting it, pageInfo.description is ' + pageInfo.description;


// =========================================================
// HW8: Accessing Elements and Traversing the DOM
// =========================================================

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


// =========================================================
// HW9: Adding/Removing Elements and Attribute Nodes
// =========================================================

// adding/removing elements
var list = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
list.appendChild(newListItem);

var firstItem = list.firstChild;
list.removeChild(firstItem);

// attribute nodes

// Renamed from header to blogHeader so it doesn't replace the Case Studies
// header that HW4's setTimeout updates.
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


// =========================================================
// HW10: Events and Form Validation
// =========================================================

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


// =========================================================
// Footer: HW4 pageInfo.pageNumber and isPublished, HW5 Date Object
// =========================================================

var footer = document.getElementById('footer');
var publishStatus = 'Draft';

if (pageInfo.isPublished) {
	publishStatus = 'Published';
}

footer.textContent = 'Page ' + pageInfo.pageNumber + ' | ' + publishStatus + ' | Copyright ' + today.getFullYear();

/* =========================================================
   JavaScript Final Project
   A summation of Homework 2 through Homework 10, built into the
   Principled Software Solutions website.
   The file has nine sections, one per homework, in order.
   Each section starts with that homework's requirements and
   the pages that use its code.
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

   Used on:
   - Home: the hero greeting and the Do it Best card highlight
   ========================================================= */

// Variables
var today = new Date();
var hourNow = today.getHours();		// Number variable
var greeting = '';					// String variable
var displayGreeting = true;			// Boolean variable

// Comparison and Logical Operators
if (hourNow > 18) {					// > is a Comparison Operator
	greeting = 'Good evening';
} else if (hourNow > 12) {
	greeting = 'Good afternoon';
} else if (hourNow >= 5 && hourNow <= 12) {	// && is a Logical Operator
	greeting = 'Good morning';
} else {
	greeting = 'Hello';
}

if (displayGreeting) {
	var greetingElement = document.getElementById('greeting');
	greetingElement.textContent = greeting + ', and welcome';
}

// Arithmetic and String Operators
var plannedWeeks = 52;
var actualWeeks = 34;
var weeksAhead = plannedWeeks - actualWeeks;	// - is an Arithmetic Operator

var dibHighlight = document.getElementById('dib-highlight');
dibHighlight.textContent = 'Point of sale files delivered ' + weeksAhead + ' weeks ahead of plan';	// + is a String Operator

// Arrays
var trades = ['Software developer', 'Cloud architect', 'Teacher'];	// Array variable
trades[2] = 'Technical educator';	// Array variable reassignment


/* =========================================================
   HW3 - Functions and Methods 🔧
   A function with no parameters
   A function with one or more parameters
   An IIFE (Immediately Invoked Function Expression)

   Used on:
   - Home: the trades under the hero and the years in business in About
   ========================================================= */

// Function with No Parameters
function showTrades() {
	var heroTrades = document.getElementById('hero-trades');
	heroTrades.textContent = trades[0] + ' · ' + trades[1] + ' · ' + trades[2];
}

showTrades();

// Function with Parameters
function setText(elementId, text) {
	var element = document.getElementById(elementId);
	element.textContent = text;
}

// IIFE (Immediately Invoked Function Expression)
var yearsInBusiness = (function () {
	var foundedYear = 2021;
	var currentYear = new Date().getFullYear();
	return currentYear - foundedYear;
}());

setText('years-in-business', 'Serving clients since 2021: ' + yearsInBusiness + ' years and counting.');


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

   Used on:
   - Do it Best case study: the client name, project list, result card, and mainframe status
   - Homeschooling Web Design article: the published year and section count
   ========================================================= */

// Literal Notation (HW5 adds the results for each project)
var caseStudy = {
	client: 'Do it Best',													// string
	satisfaction: 10,														// number
	onBudget: true,															// boolean
	hadCriticalRollbacks: false,
	mainframeStatus: 'Running',
	draftNote: 'Internal draft note, not for the public page',
	projects: [																// array
		'Point of sale files',
		'Bin and price tickets',
		'Point of sale price change files',
		'Vendor promotions'
	],
	projectCount: function () {												// function
		return this.projects.length;
	}
};

// Accessing the Object's Properties and Method
setText('case-eyebrow', caseStudy.client + ' · Mainframe modernization');
setText('project-list', 'The ' + caseStudy.projectCount() + ' projects: '
	+ caseStudy.projects[0] + ', ' + caseStudy.projects[1] + ', '
	+ caseStudy.projects[2] + ', and ' + caseStudy.projects[3] + '.');

if (caseStudy.onBudget) {
	setText('case-result-foot', 'Delivered on budget and on schedule');
} else {
	setText('case-result-foot', 'Delivered on schedule');
}

// Constructor Notation
var blogPost = new Object();

blogPost.title = 'Homeschooling Web Design: No Experience Needed';		// string
blogPost.subtitle = 'Website Development: The Perfect Introduction to Technology';
blogPost.category = 'Computer science';
blogPost.year = 2025;													// number
blogPost.isPublished = true;											// boolean
blogPost.sections = [													// array
	'From Desktop Apps to Web Apps',
	'Why Start with Web Development?',
	'What Exactly Are HTML, CSS, and JavaScript?',
	'Getting Started: Your Path Forward'
];
blogPost.sectionCount = function () {									// function
	return this.sections.length;
};

if (blogPost.isPublished) {
	setText('article-summary', 'Published in ' + blogPost.year + ' · ' + blogPost.sectionCount() + ' sections');
} else {
	setText('article-summary', 'Draft');
}

// Updating a Property (the mainframe was powered down on September 30, 2026)
caseStudy.mainframeStatus = 'Powered down';
setText('mainframe-status', 'Mainframe status: ' + caseStudy.mainframeStatus);

// Removing a Property (internal notes don't belong on the public page)
delete caseStudy.draftNote;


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

   Used on:
   - Do it Best case study: the metric cards, satisfaction score, and project range
   - Homeschooling Web Design article: the Share on LinkedIn button
   - Contact: the email link
   - Every page: the PSS brand mark and the footer year
   ========================================================= */

// Object Within an Array Within an Object
caseStudy.results = [
	{
		label: 'Projects 1 and 3 · Point of sale files',						// string
		goal: 'Rebuild point of sale file generation in the cloud and validate the results.',
		detail: 'New data pipelines generated point of sale files for members. The team compared the new output with mainframe files, investigated differences, and documented approved changes before rollout.',
		proofNote: 'Completed within the agreed fixed cost and schedule.',
		hasResults: true,														// boolean
		weeks: 34,																// number
		plannedWeeks: 52,
		plannedDevelopers: 4,
		changeOrders: 1,
		onBudget: true,
		developers: ['Steve Finn', 'Scott Stevens']							// array
	},
	{
		label: 'Project 2 · Bin and price tickets',
		goal: 'Replace a mainframe request process with a distributed service.',
		detail: 'Requests from business applications moved through a shared API and processing service, with generated documents and request history made available to the teams who fulfill them.',
		proofNote: 'Completed by the agreed end date and within the fixed project cost.',
		hasResults: true,
		weeks: 28,
		plannedDevelopers: 4,
		changeOrders: 0,
		onBudget: true,
		developers: ['Ian Barthel']
	},
	{
		label: 'Project 4 · Vendor promotions',
		goal: 'Move vendor promotion services off the mainframe.',
		detail: 'The scope covered assigning vendor promotion IDs, sourcing item details from distributed data, and removing mainframe update services.',
		hasResults: false,
		developers: ['Zach Cronin']
	}
];

var posFiles = caseStudy.results[0];
var tickets = caseStudy.results[1];

// Document Object Model
var metricPos = document.getElementById('metric-pos');
metricPos.innerHTML = '<span class="case-metric-label">' + posFiles.label + '</span>'
	+ '<strong>' + posFiles.weeks + ' weeks</strong>'
	+ '<p>Delivered with ' + posFiles.developers.length + ' developers, against an initial plan of '
	+ posFiles.plannedWeeks + ' weeks and ' + posFiles.plannedDevelopers + ' developers.</p>';

var metricTickets = document.getElementById('metric-tickets');
metricTickets.innerHTML = '<span class="case-metric-label">' + tickets.label + '</span>'
	+ '<strong>' + tickets.weeks + ' weeks</strong>'
	+ '<p>Delivered with ' + tickets.developers.length + ' developer, against an initial estimate of '
	+ tickets.plannedDevelopers + ' developers.</p>';

// Global String Object
var initials = 'pss';
setText('brand-mark-header', initials.toUpperCase());
setText('brand-mark-footer', initials.toUpperCase());

var email = 'Matt@PrincipledSoftware.net'.toLowerCase();	// email addresses are shown in lowercase
var contactEmail = document.getElementById('contact-email');
contactEmail.textContent = email;
contactEmail.href = 'mailto:' + email;

// Global Number Object
var percentFaster = (posFiles.plannedWeeks - posFiles.weeks) / posFiles.plannedWeeks * 100;
metricPos.innerHTML += '<p class="case-metric-extra">' + percentFaster.toFixed(0) + '% faster than planned</p>';

var satisfaction = document.getElementById('case-satisfaction');
satisfaction.innerHTML = caseStudy.satisfaction.toString() + '<span>/10</span>';

// Global Math Object
var longestProject = Math.max(posFiles.weeks, tickets.weeks);
var shortestProject = Math.min(posFiles.weeks, tickets.weeks);
setText('metric-range', 'Projects with delivery results took between ' + shortestProject + ' and ' + longestProject + ' weeks.');

// Global Date Object
var shutdownDate = new Date(2026, 8, 30);	// months start at 0, so 8 is September
var millisecondsPerDay = 1000 * 60 * 60 * 24;
var daysSinceShutdown = Math.floor((today.getTime() - shutdownDate.getTime()) / millisecondsPerDay);

setText('current-year', today.getFullYear());

// Browser Object Model (window.alert is used in validateEmail in HW10)
var shareButton = document.getElementById('share-article');
shareButton.onclick = function () {
	window.open('https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fprincipledsoftware.net%2Fblog%2Fhomeschooling-web-design.html');
};


/* =========================================================
   HW6 - Decisions/Loops Part 1 🤔
   A for loop that iterates over an array
   A while loop that iterates over an array
   A do while loop that iterates over an array

   Used on:
   - Homeschooling Web Design article: the table of contents (for loop)
   - Do it Best case study: the project timeline (while loop) and its developers (do while loop)
   ========================================================= */

// For Loop (builds the article's table of contents from blogPost.sections)
var articleToc = document.getElementById('article-toc');

for (var i = 0; i < blogPost.sections.length; i++) {
	articleToc.innerHTML += '<li><a href="#section-' + (i + 1) + '">' + blogPost.sections[i] + '</a></li>';
}

// While Loop (builds a timeline entry for each project)
var projectTimeline = document.getElementById('project-timeline');
var i = 0;

while (i < caseStudy.results.length) {
	buildTimelineEntry(caseStudy.results[i]);
	i++;
}

function buildTimelineEntry(result) {
	var entry = '<article class="timeline-entry">'
		+ '<div class="timeline-marker timeline-marker-hidden" aria-hidden="true"></div>'
		+ '<div class="timeline-content">'
		+ '<p class="timeline-kicker">' + result.label + '</p>'
		+ '<h3>' + result.goal + '</h3>'
		+ '<p>' + result.detail + '</p>';

	if (result.hasResults) {
		var developerWord = 'developers';
		if (result.developers.length == 1) {
			developerWord = 'developer';
		}

		var changeOrderWord = 'change orders';
		if (result.changeOrders == 1) {
			changeOrderWord = 'change order';
		}

		entry += '<div class="timeline-proof">'
			+ '<strong>' + result.weeks + ' weeks · ' + result.developers.length + ' ' + developerWord
			+ ' · ' + result.changeOrders + ' ' + changeOrderWord + '</strong>'
			+ '<span>' + result.proofNote + '</span>'
			+ '</div>';
	}

	// Do While Loop (lists each developer on the project)
	var developerList = '';
	var d = 0;
	do {
		developerList += result.developers[d];

		if (d < result.developers.length - 1) {
			developerList += ' and ';
		}

		d++;
	} while (d < result.developers.length)

	entry += '<p class="timeline-team">Developed by ' + developerList + '</p>'
		+ '</div>'
		+ '</article>';

	projectTimeline.innerHTML += entry;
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

   Used on:
   - Do it Best case study: the delivery scorecard, cost control card, and shutdown status
   - Contact: the day of the week greeting (switch statement)
   ========================================================= */

var scorecard = document.getElementById('scorecard');

function addScore(text) {
	scorecard.innerHTML += '<li>' + text + '</li>';
}

// Comparison Operators
if (caseStudy.satisfaction == '10') {
	addScore('A perfect 10 out of 10 from Do it Best\'s final stakeholder review');
}

if (posFiles.developers.length !== posFiles.plannedDevelopers) {
	addScore('Point of sale files delivered with ' + posFiles.developers.length + ' developers instead of ' + posFiles.plannedDevelopers);
}

if (tickets.plannedDevelopers > tickets.developers.length) {
	addScore('Bin and price tickets needed ' + (tickets.plannedDevelopers - tickets.developers.length) + ' fewer developers than estimated');
}

if (tickets.weeks < posFiles.weeks) {
	addScore('Bin and price tickets was the quickest delivery at ' + tickets.weeks + ' weeks');
}

if (tickets.changeOrders === 0) {
	addScore('Bin and price tickets finished with zero change orders');
}

// Logical Operators and an If Else Statement
if (posFiles.changeOrders != 0 && posFiles.changeOrders <= 1) {
	addScore('Point of sale files needed just one change order, with no impact on cost or schedule');
}

if (!caseStudy.hadCriticalRollbacks) {
	addScore('Zero critical rollbacks across all four projects');
}

var metricBudget = document.getElementById('metric-budget');

if (!posFiles.onBudget || !tickets.onBudget) {
	metricBudget.innerHTML = '<span class="case-metric-label">Projects 1, 2, and 3 · Cost control</span>'
		+ '<strong>Over budget</strong>'
		+ '<p>At least one project went over its fixed cost.</p>';
} else {
	metricBudget.innerHTML = '<span class="case-metric-label">Projects 1, 2, and 3 · Cost control</span>'
		+ '<strong>On budget</strong>'
		+ '<p>Projects 2 and 3 had no change orders. Project 1 had one, with no impact on cost or schedule.</p>';
}

if (daysSinceShutdown >= 0) {
	setText('shutdown-status', 'The mainframe has been powered down for ' + daysSinceShutdown + ' days.');
} else {
	setText('shutdown-status', 'The mainframe shutdown is ' + (0 - daysSinceShutdown) + ' days away.');
}

// Switch Statement (greets visitors on the contact page by day of the week)
var day = today.getDay();
var dayName = '';

switch (day) {
	case 0:
		dayName = 'Sunday';
		break;
	case 1:
		dayName = 'Monday';
		break;
	case 2:
		dayName = 'Tuesday';
		break;
	case 3:
		dayName = 'Wednesday';
		break;
	case 4:
		dayName = 'Thursday';
		break;
	case 5:
		dayName = 'Friday';
		break;
	case 6:
		dayName = 'Saturday';
		break;
}

setText('contact-day', 'Happy ' + dayName + '! The first step is simple');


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

   Used on:
   - Homeschooling Web Design article: the post info, the eyebrow and subtitle around the title, and the table of contents tags
   ========================================================= */

// DOM Methods
var postInfo = document.getElementById('post-info');
var firstSection = document.getElementById('section-1');
var articleContent = document.getElementsByClassName('article-content')[0];
var paragraphs = articleContent.getElementsByTagName('p');
var listItems = articleContent.getElementsByTagName('li');
var articleTitle = document.querySelector('#homeschooling-web-design h1');

// textContent and innerHTML
postInfo.innerHTML = 'This article has <strong>' + paragraphs.length + ' paragraphs</strong> and <strong>'
	+ listItems.length + ' list items</strong>, starting with "' + firstSection.textContent + '".';

// previousElementSibling and nextElementSibling (the eyebrow and deck around the title)
var articleEyebrow = articleTitle.previousElementSibling;
var articleDeck = articleTitle.nextElementSibling;

articleEyebrow.innerHTML = '<span class="eyebrow-dot"></span> ' + blogPost.category;
articleDeck.textContent = blogPost.subtitle;

// firstElementChild and lastElementChild (tags on the table of contents)
var firstTocItem = articleToc.firstElementChild;
var lastTocItem = articleToc.lastElementChild;

firstTocItem.innerHTML += ' <span class="toc-tag">Start here</span>';
lastTocItem.innerHTML += ' <span class="toc-tag">Next steps</span>';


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

   Used on:
   - Homeschooling Web Design article: the added idea and the arrows on external links
   - Every page: removes the JavaScript notice at the top
   ========================================================= */

// Adding Elements
var ideasList = document.getElementById('ideas-list');
var newIdea = document.createElement('li');
var newIdeaText = document.createTextNode('Create video games to share with family and friends');
newIdea.appendChild(newIdeaText);
ideasList.appendChild(newIdea);

// Removing Elements (JavaScript is running, so the notice is no longer needed)
var jsNotice = document.getElementById('js-notice');
document.body.removeChild(jsNotice);

// Attribute Nodes (links that open in a new tab get an arrow)
var articleLinks = articleContent.getElementsByTagName('a');

for (var i = 0; i < articleLinks.length; i++) {
	if (articleLinks[i].hasAttribute('target')) {
		articleLinks[i].className = 'external-link';
	}
}


/* =========================================================
   HW10 - Events ⚡
   DOM Event Handlers
   - onblur
   - onclick
   Event Listener without parameters
   Event Listener with parameters

   Used on:
   - Every page: the navigation links and the mobile menu button
   - Contact: the contact form checks
   ========================================================= */

// Navigation (links switch between the Home, Case Study, Article, and Contact views)
var navigation = document.getElementById('primary-navigation');
var menuToggle = document.getElementById('menu-toggle');

function showView(viewId) {
	var views = document.getElementsByClassName('view');

	for (var i = 0; i < views.length; i++) {
		views[i].className = 'view view-hidden';
	}

	document.getElementById(viewId).className = 'view';
	navigation.className = 'primary-navigation';
}

function connectViewLinks(linkClass, viewId) {
	var links = document.getElementsByClassName(linkClass);

	for (var i = 0; i < links.length; i++) {
		links[i].onclick = function () {
			showView(viewId);
		};
	}
}

connectViewLinks('view-link-home', 'home');
connectViewLinks('view-link-case-study', 'do-it-best');
connectViewLinks('view-link-article', 'homeschooling-web-design');
connectViewLinks('view-link-contact', 'contact');

showView('home');

menuToggle.onclick = function () {
	if (navigation.className === 'primary-navigation') {
		navigation.className = 'primary-navigation is-open';
	} else {
		navigation.className = 'primary-navigation';
	}
};

// Contact Form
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
		window.alert('Thanks for reaching out, ' + firstNameInput.value + '!');	// Browser Object Model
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

 
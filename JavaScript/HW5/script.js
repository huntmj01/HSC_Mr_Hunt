/* =========================================================
   Objects Part 2 🧩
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

// literal notation
var pageInfo = {
	title: 'Case Studies',
	description: 'This page details different case studies for Principled Software Solutions.',
	pageNumber: 1,
	isPublished: true,
	caseStudies: [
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
			technologiesLearned: ['C#', '.NET Core', 'Aurelia']
		}
	],
	caseStudyCount: function () {
		return this.caseStudies.length;
	}
};

// Browser Object Model

var screenWidth = window.screen.width;	// shown at the bottom of the page

// window.open runs when the "Visit principledsoftware.net" button is clicked
var visitButton = document.getElementById('visit');
visitButton.onclick = function () {
	window.open('https://principledsoftware.net');
};

// window.alert runs when the "Show a special message" button is clicked
var messageButton = document.getElementById('special-message');
messageButton.onclick = function () {
	window.alert('a special message from principledsoftware.net');
};

// Document Object Model
var pageBreak = '<br><br>';
var header = document.getElementById('header');
var paragraph = document.getElementById('paragraph');
var div = document.getElementById('div');

header.textContent = pageInfo.title;
paragraph.textContent = pageInfo.description;

div.innerHTML = pageInfo.caseStudies[0].title;
div.innerHTML += pageBreak + pageInfo.caseStudies[0].description;

if (pageInfo.caseStudies[0].hasQuote) {
	div.innerHTML += pageBreak + pageInfo.caseStudies[0].quote;
}

div.innerHTML += pageBreak + 'Project length: ' + pageInfo.caseStudies[0].durationMonths + ' months';

div.innerHTML += pageBreak 
	+ 'Technologies learned: ' 
	+ pageInfo.caseStudies[0].technologiesLearned[0] 
	+ ', ' 
	+ pageInfo.caseStudies[0].technologiesLearned[1] 
	+ ', ' 
	+ pageInfo.caseStudies[0].technologiesLearned[2];
	

div.innerHTML += pageBreak + pageInfo.caseStudies[1].title;
div.innerHTML += pageBreak + pageInfo.caseStudies[1].description;

if (pageInfo.caseStudies[1].hasQuote) {
	div.innerHTML += pageBreak + pageInfo.caseStudies[1].quote;
}

div.innerHTML += pageBreak + 'Project length: ' + pageInfo.caseStudies[1].durationMonths + ' months';

div.innerHTML += pageBreak 
	+ 'Technologies learned: ' 
	+ pageInfo.caseStudies[1].technologiesLearned[0] 
	+ ', ' 
	+ pageInfo.caseStudies[1].technologiesLearned[1] 
	+ ', ' 
	+ pageInfo.caseStudies[1].technologiesLearned[2];
	

// Global Objects

// String Object
header.textContent = pageInfo.title.toUpperCase();
div.innerHTML += pageBreak + pageInfo.title.toLowerCase();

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

var randomIndex = Math.floor(Math.random() * pageInfo.caseStudyCount());
div.innerHTML += pageBreak + 'Featured case study: ' + pageInfo.caseStudies[randomIndex].title;

// Date Object
var today = new Date();

div.innerHTML += pageBreak + 'Page loaded on ' + today.toDateString();
div.innerHTML += pageBreak + 'Copyright ' + today.getFullYear();

// Browser Object Model (screen width from the top of the file)
div.innerHTML += pageBreak + 'You are viewing this page on a screen that is ' + screenWidth + ' pixels wide.';

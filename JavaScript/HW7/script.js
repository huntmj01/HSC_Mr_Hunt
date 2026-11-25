/*
var pageInfo = {
	title: 'Case Studies',
	description: 'This page details different case studies for Principled Software Solutions.',
	caseStudies: [
		{
			title: 'MapAuthority',
			description: 'I partnered with Redesigned Retail to embark on a two year project to build a website designed to allow suppliers to monitor and enforce Amazon pricing among their retailers. As the sole developer, I built the entire site from the ground up, including setting up the full end-to-end cloud architecture. The result was a robust, scalable solution that met the client\'s needs and exceeded their expectations.',
			quote: '"Matt delivered an exceptional product that exceeded our expectations. His ability to bridge the gap between stakeholders like myself and the complexities of technology is truly unparalleled." - Kyle H., Owner of Redesigned Retail and MapAuthority',
			hasQuote: true,
			technologiesLearned: ['C#', '.NET Core', 'Vue 3']
		},
		{
			title: 'Do it Best - Rebate Team',
			description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
			hasQuote: false,
			technologiesLearned: ['C#', '.NET Core', 'Aurelia', 'MSSQL']
		}
	],
	caseStudyCount: function () {
		return this.caseStudies.length;
	}
};

var pageBreak = '<br><br>';
var header = document.getElementById('header');
var paragraph = document.getElementById('paragraph');
var div = document.getElementById('div');
var count = pageInfo.caseStudyCount();

header.textContent = pageInfo.title;
paragraph.textContent = pageInfo.description;

// Comparision Operators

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

if (count >= 2) {
	div.innerHTML += pageBreak + 'Case study count is greater than or equal to 2';
}

if (count <= 2) {
	div.innerHTML += pageBreak + 'Case study count is less than or equal to 2';
}

// Comparing two expressions

var fudgeFactor = 1;

if ((count + fudgeFactor) > (1 + 1)) {
	div.innerHTML += pageBreak + 'Case study count with fudge factor is greater than 2';
}

// Logical Operators 

if (count !== '2' && count > 2) {
	div.innerHTML += pageBreak + 'Case study is not strict equal to 2 and is greater than 2.';
} else {
	div.innerHTML += pageBreak + 'Case study is is strict equal to 2 and is less than or equal to 2';
}

if (count !== '2' || count > 2) {
	div.innerHTML += pageBreak + 'Case study is not strict equal to 2 or is greater than 2';
}

if (!(count === '2')) {
	div.innerHTML += pageBreak + 'Case study count is not strict equal to 2';
}

// Switch Statements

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

*/

var pageInfo = {
    title: 'Case Studies',
    description: 'This page detailes different case studies for Principled Software Solutions',
    caseStudies: [
        {
            title: 'MapAuthority',
            description: 'I partnered with Redesigned Retail to embark on a two year project to build a website designed to allow suppliers to monitor and enforce Amazon pricing among their retailers. As the sole developer, I built the entire site from the ground up, including setting up the full end-to-end cloud architecture. The result was a robust, scalable solution that met the client\'s needs and exceeded their expectations.',

            quote: '"Matt delivered an exceptional product that exceeded our expectations. His ability to bridge the gap between stakeholders like myself and the complexities of technology is truly unparalleled." - Kyle H., Owner of Redesigned Retail and MapAuthority',
            hasQuote: true,
            technologiesLearned: ['C#', '.NET Core', 'Vue 3']
        },
        {
            title: 'Do it best - Rebate Team',
            description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
            hasQuote: false,
            technologiesLearned: ['C#', '.NET Core', 'Aurelia']
        }
    ],
    caseStudyCount: function () {
        return this.caseStudies.length;
    }
}

var pageBreak = '<br><br>';
var header = document.getElementById('header');
var paragraph = document.getElementById('paragraph');
var div = document.getElementById('div');
var count = pageInfo.caseStudyCount();

header.textContent = pageInfo.title;
paragraph.textContent = pageInfo.description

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


/*

// Browser Object Model

console.log('The current screen width is ' + window.screen.width);

//window.open('https://principledsoftware.net');
//window.alert('a special message from principledsoftware.net');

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

// Number Object
var number = 10.2366;

div.innerHTML += pageBreak + number;
div.innerHTML += pageBreak + number.toFixed(2);

// Math Object
var pi = Math.PI;

div.innerHTML += pageBreak + pi;

// Date Object
var today = new Date();

div.innerHTML += pageBreak + 'Copyright ' + today.getFullYear();

*/











/*
var pageTitle = pageInfo.title;
var caseStudyCount = pageInfo.caseStudyCount();

console.log('The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies.'); 



// object notation
/*

var pageInfo = new Object();

pageInfo.title = 'Case Studies';
pageInfo.caseStudies = [
	{
		title: 'Do it Best - Rebate Team',
		description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
		hasQuote: false,
		technologiesLearned: ['C#', '.NET Core', 'Vue 3']
	}	
]; 



// Updating an object

pageInfo.title = 'Principled Software Solutions Case Studies'

setTimeout(() => {
	header.textContent = pageInfo.title;
}, 3000);

var paragraph = document.getElementById('paragraph');

pageInfo['description'] = 'This page details Principled Software Solutions case studies.';
paragraph.textContent = pageInfo.description;

delete pageInfo.description;
paragraph.textContent = pageInfo.description;
*/
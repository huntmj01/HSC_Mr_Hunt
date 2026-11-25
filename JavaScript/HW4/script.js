// literal notation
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

var pageTitle = pageInfo.title;
var caseStudyCount = pageInfo.caseStudyCount();

console.log('The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies.');
console.log('Page number: ' + pageInfo.pageNumber + ', published: ' + pageInfo.isPublished);

var header = document.getElementById('header');
header.textContent = pageTitle;

// constructor notation
/*

var pageInfo = new Object();

pageInfo.title = 'Case Studies';
pageInfo.caseStudies = ['MapAuthority', 'Do it Best - Rebate Team']

*/

// Updating an object
pageInfo.title = 'Principled Software Solutions Case Studies';

setTimeout(() => {
	header.textContent = pageInfo.title;
}, 3000);

var paragraph = document.getElementById('paragraph');

pageInfo['description'] = 'This page details Principled Software Solutions case studies.';
paragraph.textContent = pageInfo.description;

delete pageInfo.description;
paragraph.textContent = pageInfo.description;
// literal notation
var pageInfo = {
	title: 'Case Studies',
	description: 'This page details different case studies for Principled Software Solutions.',
	caseStudies: ['MapAuthority', 'Do it Best - Rebate Team'],
	caseStudyCount: function () {
		return this.caseStudies.length;
	}
};

var pageTitle = pageInfo.title;
var caseStudyCount = pageInfo.caseStudyCount();

console.log('The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies.'); 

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
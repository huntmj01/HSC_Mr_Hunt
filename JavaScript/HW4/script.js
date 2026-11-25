/* =========================================================
   Objects Part 1 📦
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

var caseCount = document.getElementById('case-count');
caseCount.textContent = 'The ' + pageTitle + ' page contains ' + caseStudyCount + ' case studies.';

var footer = document.getElementById('footer');
var publishStatus = 'Draft';

if (pageInfo.isPublished) {
	publishStatus = 'Published';
}

footer.textContent = 'Page ' + pageInfo.pageNumber + ' | ' + publishStatus;

var header = document.getElementById('header');
header.textContent = pageTitle;

// constructor notation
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

var postSummary = document.getElementById('post-summary');

if (blogPost.isPublished) {
	postSummary.textContent = 'From the blog: ' + blogPost.title + ' (Published in ' + blogPost.year + ' | ' + blogPost.sectionCount() + ' sections)';
} else {
	postSummary.textContent = 'From the blog: ' + blogPost.title + ' (Draft)';
}

// Updating an object
pageInfo.title = 'Principled Software Solutions Case Studies';
header.textContent = pageInfo.title;

var paragraph = document.getElementById('paragraph');

pageInfo['description'] = 'This page details Principled Software Solutions case studies.';
paragraph.textContent = pageInfo.description;

// The paragraph keeps the description; the result of the delete is shown below it.
delete pageInfo.description;
var deleteResult = document.getElementById('delete-result');
deleteResult.textContent = 'After deleting it, pageInfo.description is ' + pageInfo.description;
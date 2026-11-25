/* =========================================================
   DOM Part 1 🌐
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

// Accessing Elements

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

var pageBreak = '<br><br>';
for (var i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = pageBreak + paragraphs[i].textContent;
}


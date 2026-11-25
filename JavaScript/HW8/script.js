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

// DOM Methods
var postInfo = document.getElementById('post-info');
var section1 = document.getElementById('s1');
var paragraphs = document.getElementsByClassName('paragraph');
var listItems = document.getElementsByTagName('li');
var ulListItem = document.querySelector('ul>li');

// textContent and innerHTML
postInfo.innerHTML = 'This post has ' + paragraphs.length + ' paragraphs and '
	+ listItems.length + ' list items. It starts with "' + section1.textContent + '"';

// previousElementSibling and nextElementSibling
var prevItem = ulListItem.previousElementSibling;
var nextItem = ulListItem.nextElementSibling;

if (prevItem == null) {
	ulListItem.innerHTML += ' (start here)';
}

nextItem.innerHTML += ' (up next)';

// firstElementChild and lastElementChild
var list = document.getElementsByTagName('ul')[1];
var firstItem = list.firstElementChild;
var lastItem = list.lastElementChild;
firstItem.textContent = 'Updated text';
lastItem.innerHTML = '<b>' + lastItem.textContent + '</b>';

// Add space above each paragraph
var pageBreak = '<br><br>';
for (var i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = pageBreak + paragraphs[i].textContent;
}


// Accessing Elements

// Post info: counts paragraphs and list items, and names the first section
var postInfo = document.getElementById('post-info');

var section1 = document.getElementById('s1');
var paragraphs = document.getElementsByClassName('paragraph');
var listItems = document.getElementsByTagName('li');

postInfo.innerHTML = 'This post has ' + paragraphs.length + ' paragraphs and '
	+ listItems.length + ' list items. It starts with "' + section1.textContent + '"';

var ulListItem = document.querySelector('ul>li');
console.log(ulListItem);
var prevItem = ulListItem.previousSibling;
var nextItem = ulListItem.nextSibling;
console.log(prevItem);
console.log(nextItem);

var list = document.getElementsByTagName('ul')[1];
var firstItem = list.firstChild;
var lastItem = list.lastChild;
console.log(firstItem);
console.log(lastItem);
firstItem.textContent = 'Updated text';

var pageBreak = '<br><br>';
for (var i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = pageBreak + paragraphs[i].textContent;
}


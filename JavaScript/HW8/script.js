// Accessing Elements

var section1 = document.getElementById('s1');
console.log(section1);

var paragraphs = document.getElementsByClassName('paragraph');
console.log(paragraphs);
console.log(paragraphs[0]);

var listItems = document.getElementsByTagName('li');
console.log(listItems);
console.log(listItems[0]);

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


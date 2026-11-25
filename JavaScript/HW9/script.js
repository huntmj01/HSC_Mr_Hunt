/* =========================================================
   DOM Part 2 📄
   DOM methods
   - createElement
   - createTextNode
   - appendChild
   - removeChild
   - hasAttribute
   DOM element properties
   - className
   ========================================================= */

// Adding Elements
var list = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
list.appendChild(newListItem);

// Removing Elements
var firstItem = list.firstElementChild;
list.removeChild(firstItem);

// Attribute Nodes
var header = document.querySelector('h2');
if (header.hasAttribute('class')) {
	var attr = header.getAttribute('class');

	header.className = 'header-color-red';

	header.title = 'Original class: ' + attr + '. Click to remove the class.';
}

// Clicking the heading removes its class
header.onclick = function () {
	header.removeAttribute('class');
};


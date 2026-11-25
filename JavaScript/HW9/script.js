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

// adding/removing elements
var list = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
list.appendChild(newListItem);

var firstItem = list.firstElementChild;
list.removeChild(firstItem);

// attribute nodes

var header = document.querySelector('h2');
if (header.hasAttribute('class')) {
	var attr = header.getAttribute('class');

	header.className = 'header-color-red';

	// Hovering over the heading shows its original class
	header.title = 'Original class: ' + attr + '. Click to remove the class.';
}

// Clicking the red heading removes its class, which turns it back to black
header.onclick = function () {
	header.removeAttribute('class');
};


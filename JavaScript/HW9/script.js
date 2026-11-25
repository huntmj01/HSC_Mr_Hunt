
// adding/removing elements
var list = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
list.appendChild(newListItem);

var firstItem = list.firstChild;
list.removeChild(firstItem);

// attribute nodes

var header = document.querySelector('h2');
if (header.hasAttribute('class')) {
	var attr = header.getAttribute('class');
	console.log('Header attribute is ' + attr);

	header.className = 'header-color-red';
}

//header.removeAttribute('class');


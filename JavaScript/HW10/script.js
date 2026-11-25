/* =========================================================
   Events ⚡
   DOM Event Handlers
   - onblur
   - onclick
   Event Listener without parameters
   Event Listener with parameters
   ========================================================= */

var firstNameInput, lastNameInput, emailInput, 
	messageInput, sendButton, errorElement;

firstNameInput = document.getElementById('first');
lastNameInput = document.getElementById('last');
emailInput = document.getElementById('email');
messageInput = document.getElementById('message');
sendButton = document.getElementById('send');
errorElement = document.getElementById('error');

// DOM Event Handlers

function validateFirstName() {
	if (firstNameInput.value == '') {
		errorElement.innerHTML += '<br>First name must have at least one character';
	}
}

function validateEmail(e) {
	if (!emailInput.value.includes('@')) {
		errorElement.innerHTML += '<br>Email field must contain a valid email';
	} else {
		window.alert('Thanks for reaching out, ' + firstNameInput.value + '!');	// Browser Object Model
	}
	e.preventDefault();
}

firstNameInput.onblur = validateFirstName;
sendButton.onclick = validateEmail;

// Event Listeners

function validateLastName() {
	if (lastNameInput.value == '') {
		errorElement.innerHTML += '<br>Last name must have at least one character';
	}
}

lastNameInput.addEventListener('blur', validateLastName, false);

// Event Listeners with Parameters

function validateMessage(minLength) {
	if (messageInput.value.length < minLength) {
		errorElement.innerHTML += '<br>Message must have more than 5 characters';
	}
}

messageInput.addEventListener('blur', function () {
	var minLength = 5;
	validateMessage(minLength);
}, false);

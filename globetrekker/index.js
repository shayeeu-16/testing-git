function validateEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
}

function myFunction() {
  var x = document.getElementById("myLinks");
  if (x.style.display === "block") {
    x.style.display = "none";
  } else {
    x.style.display = "block";
  }
}


function submitForm(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

  let isEmailOk = false
  
  if (!fullName.value) {
    nameError.innerHTML = 'Name is required!'
  } else {
    nameError.innerHTML = ''  
  }

  if (!email.value) {
    emailError.innerHTML = 'Email is required!'
  } else {
    isEmailOk = validateEmail(email.value)
    if (isEmailOk) {
        emailError.innerHTML = ''
    } else {
        emailError.innerHTML = 'Invalid email format!'
    }
}

  if (!message.value) {
    messageError.innerHTML = 'Message is required!'
  } else {
    messageError.innerHTML = ''
  }

  if (fullName.value && isEmailOk && message.value) {
    console.log({
        name: fullName.value,
        email: email.value,
        message: message.value
    })

    fullName.value = ''
    email.value = ''
    message.value = ''
    nameError.innerHTML = ''
    emailError.innerHTML = ''
    messageError.innerHTML = ''
    isEmailOk = false;
    alert("Thank you! Your message has been sent. We'll get back to you soon.")
  }

};



// Get the button that opens the modal
var btn = document.getElementById("bookBtn");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// // When the user clicks on the button, open the modal
// btn.onclick = function() {
//   modal.style.display = "block";
// }

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

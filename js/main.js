function validateForm() {

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // Clear previous errors
    const errors = document.querySelectorAll(".error");
    errors.forEach(function(error) {
        error.innerText = "";
    });

    // NAME
    if (name.value.trim() === "") {
        name.nextElementSibling.innerText = "Please enter your name";
        isValid = false;
    }

    // EMAIL
    if (email.value.trim() === "") {
        email.nextElementSibling.innerText = "Please enter your email";
        isValid = false;
    } else if (!validateEmail(email.value)) {
        email.nextElementSibling.innerText = "Please enter a valid email";
        isValid = false;
    }

    // SUBJECT
    if (subject.value.trim() === "") {
        subject.nextElementSibling.innerText = "Please enter subject";
        isValid = false;
    }

    // MESSAGE
    if (message.value.trim() === "") {
        message.nextElementSibling.innerText = "Please enter message";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        alert("Send message successfully!");
        document.getElementById("myForm").reset();
    }
}

function validateEmail(email) {
    var emailRegex = /\S+@\S+\.\S+/;
    return emailRegex.test(email);
}

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const faqBox = question.parentElement;

        faqBox.classList.toggle("active");

        const arrow = question.querySelector(".arrow");

        if(faqBox.classList.contains("active")){
            arrow.innerHTML = "⌃";
        }
        else{
            arrow.innerHTML = "⌄";
        }

    });

});

function main(){

    const dropdown = document.querySelector(".dropdown");
    const menu = document.querySelector(".dropdown-menu");

    dropdown.addEventListener("mouseenter", function(){

        menu.style.opacity = "1";
        menu.style.visibility = "visible";
        menu.style.transform = "translateY(0)";

    });

    dropdown.addEventListener("mouseleave", function(){

        menu.style.opacity = "0";
        menu.style.visibility = "hidden";
        menu.style.transform = "translateY(10px)";

    });

}

main();
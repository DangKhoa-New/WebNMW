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

<<<<<<< HEAD
main();

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();
renderCart();

function addToCart(name, price, image){

    let existing = cart.find(item => item.name === name);

    if(existing){
        existing.quantity += 1;
    }
    else{
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart();
}

function updateCartCount(){

    let total = 0;

    cart.forEach(item =>{
        total += item.quantity;
    });

    const count = document.getElementById("cart-count");

    if(count){
        count.innerText = total;
    }
}

function goToCart(){
    window.location.href = "cart.html";
}

function renderCart(){

    const cartItems = document.getElementById("cart-items");

    if(!cartItems) return;

    const subtotalElement = document.getElementById("subtotal");

    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if(cart.length === 0){

        cartItems.innerHTML = `
            <div style="
                background:white;
                padding:80px;
                border-radius:25px;
                text-align:center;
            ">
                <h2>Your cart is empty</h2>
            </div>
        `;

        subtotalElement.innerText = "$0";
        totalElement.innerText = "$0";

        return;
    }

    cart.forEach((item,index)=>{

        subtotal += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div class="left">

                    <img src="${item.image}">

                    <div class="info">
                        <h3>${item.name}</h3>
                        <p>$${item.price}</p>
                    </div>

                </div>

                <div class="quantity">

                    <button onclick="decrease(${index})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="increase(${index})">+</button>

                </div>

                <h3>
                    $${(item.price * item.quantity).toFixed(2)}
                </h3>

                <span class="remove"
                onclick="removeItem(${index})">
                    Remove
                </span>

            </div>
        `;
    });

    subtotalElement.innerText =
        "$" + subtotal.toFixed(2);

    totalElement.innerText =
        "$" + (subtotal + 5.99).toFixed(2);
}

function increase(index){

    cart[index].quantity++;

    saveCart();
}

function decrease(index){

    if(cart[index].quantity > 1){
        cart[index].quantity--;
    }

    saveCart();
}

function removeItem(index){

    cart.splice(index,1);

    saveCart();
}

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    renderCart();
}

function checkout(){

    alert("Payment Successful!");

    localStorage.removeItem("cart");

    cart = [];

    renderCart();

    updateCartCount();
}
=======
main();
>>>>>>> 138a8786fd8dd0631c875bf3ffa90c07d72a7aa5

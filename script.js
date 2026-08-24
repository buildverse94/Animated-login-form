const signUpButton = document.getElementById("signUp");
const signInButton = document.getElementById("signIn");
const container = document.getElementById("container");

if(signUpButton && signInButton && container) {
    signUpButton.addEventListener("click", () => {
        container.classList.add("right-panel-active");
    });

    signInButton.addEventListener("click", () => {
        container.classList.remove("right-panel-active");
    });
}

//Form Validation 

function showAlert(message) {
    alert(message);
}

//sign up from validation

const signUpForm = document.querySelector(".sign-up-container form");

if(signUpForm) {
    signUpForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const fullNameInput = signUpForm.querySelector('input[placeholder="Full Name"]');

        const emailInput = signUpForm.querySelector('input[placeholder="Email"]');
        const passwordInput = signUpForm.querySelector('input[placeholder="Password"]');

        const fullName = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        //check if field are empty or not ?
        
        if (fullName === '') {
            showAlert("Please enter your Full name!");
            fullNameInput.focus();
            return;
        }

        if(email === '') {
            showAlert("Please enter your email address!");
            emailInput.focus();
            return
        }

        //email validaton check 

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if(!email.match(emailPattern)) {
            showAlert("Please enter a valid Email address!");
            emailInput.focus();
            return;
        }

        if(password === '') {
            showAlert("Plase enter a Password!");
            passwordInput.focus();
            return;       
        }

        if(password.length < 6) {
            showAlert("Password must be at least 6 character long!");
            passwordInput.focus();
            return
        }

        showAlert("Account successfully created!");
        signUpForm.reset();
    });
}


//sign In form Validation

const signInForm = document.querySelector(".sign-in-container form");

if(signInForm) {
    signInForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const emailInput = signInForm.querySelector('input[placeholder="Email"]');
        const passwordInput = signInForm.querySelector('input[placeholder="Password"]');

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if(email === '') {
            showAlert("Please enter your Email address!");
            emailInput.focus();
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(!email.match(emailPattern)) {
            showAlert("Please enter a valid Email address!");
            emailInput.focus();
            return;
        }

        if(password === '') {
            showAlert("Please enter your Password!");
            passwordInput.focus();
            return;
        }

        //if all conditions pass show the successfull message
        showAlert("Sign in successfull!");
        signInForm.reset();
    })
}
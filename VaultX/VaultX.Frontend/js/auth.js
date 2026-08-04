// Show or hide password
function showPassword() {
    var passwordInput = document.getElementById("password");
    var eyeIcon = document.querySelector(".eye-icon");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}


// Get the login form
var loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var email = document.getElementById("email").value;
        var password = document.getElementById("password").value;
        var loginButton = document.getElementById("loginButton");

        if (email === "" || password === "") {
            alert("Please enter your email and password.");
            return;
        }

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        loginButton.innerText = "Logging in...";
        loginButton.disabled = true;

        setTimeout(function () {

            alert("Login successful!");

            window.location.href = "dashboard.html";

        }, 1000);

    });
}


// Show or hide register password
function showRegisterPassword() {
    var passwordInput = document.getElementById("registerPassword");
    var eyeIcon = document.getElementById("registerEyeIcon");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}


// Get register form
var registerForm = document.getElementById("registerForm");


// Check whether register page is open
if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var fullName = document.getElementById("fullName").value;
        var email = document.getElementById("registerEmail").value;
        var password = document.getElementById("registerPassword").value;
        var confirmPassword = document.getElementById("confirmPassword").value;
        var terms = document.getElementById("terms").checked;
        var registerButton = document.getElementById("registerButton");

        // Empty field check
        if (
            fullName === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            alert("Please complete all fields.");
            return;
        }

        // Password length check
        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        // Confirm password check
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Terms check
        if (terms === false) {
            alert("Please agree to the Terms and Privacy Policy.");
            return;
        }

        // Loading text
        registerButton.innerText = "Creating Account...";
        registerButton.disabled = true;

        // Dummy registration
        setTimeout(function () {

            alert("Account created successfully!");

            // Go to login page
            window.location.href = "login.html";

        }, 1000);

    });
}

// ======================================
// GOOGLE LOGIN (Demo)
// ======================================

var googleLoginButton =
    document.getElementById("googleLoginButton");

if (googleLoginButton) {

    googleLoginButton.addEventListener(
        "click",
        function () {

            googleLoginButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Signing in...
            `;

            googleLoginButton.disabled = true;

            setTimeout(function () {

                var googleUser = {

                    name: "Google User",

                    email: "googleuser@gmail.com",

                    loginMethod: "google"

                };


                // Save login session

                localStorage.setItem(
                    "vaultxCurrentUser",
                    JSON.stringify(googleUser)
                );

                sessionStorage.setItem(
                    "vaultxLoggedInUser",
                    JSON.stringify(googleUser)
                );


                alert(
                    "Google login successful!"
                );

                window.location.href =
                    "dashboard.html";

            }, 1200);

        }
    );

}
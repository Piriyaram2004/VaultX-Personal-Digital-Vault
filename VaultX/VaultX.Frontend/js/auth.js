// ===============================================
// VaultX - Authentication JavaScript
// auth.js
// ===============================================


// ===============================================
// STORAGE KEYS
// ===============================================

var REGISTERED_USERS_KEY =
    "vaultxRegisteredUsers";

var CURRENT_USER_KEY =
    "vaultxCurrentUser";

var LOGGED_IN_USER_KEY =
    "vaultxLoggedInUser";

var REMEMBERED_EMAIL_KEY =
    "vaultxRememberedEmail";


// ===============================================
// GET REGISTERED USERS
// ===============================================

function getRegisteredUsers() {

    var savedUsers =
        localStorage.getItem(
            REGISTERED_USERS_KEY
        );

    if (!savedUsers) {
        return [];
    }

    try {

        var users =
            JSON.parse(savedUsers);

        if (Array.isArray(users)) {
            return users;
        }

        return [];

    } catch (error) {

        console.error(
            "Unable to load registered users:",
            error
        );

        return [];
    }
}


// ===============================================
// SAVE REGISTERED USERS
// ===============================================

function saveRegisteredUsers(users) {

    localStorage.setItem(
        REGISTERED_USERS_KEY,
        JSON.stringify(users)
    );
}


// ===============================================
// CREATE USER INITIALS
// ===============================================

function createUserInitials(fullName) {

    var nameParts =
        String(fullName || "")
            .trim()
            .split(/\s+/);

    var initials = "";

    nameParts.forEach(function (namePart) {

        if (namePart.length > 0) {

            initials +=
                namePart
                    .charAt(0)
                    .toUpperCase();
        }
    });

    return initials.substring(0, 2) || "U";
}


// ===============================================
// SAVE LOGIN SESSION
// ===============================================

function saveLoginSession(
    user,
    rememberUser
) {

    var sessionUser = {

        id:
            user.id,

        name:
            user.name,

        email:
            user.email,

        initials:
            user.initials ||
            createUserInitials(user.name),

        loginMethod:
            user.loginMethod || "email",

        profileImage:
            user.profileImage || "",

        loggedInAt:
            Date.now()
    };


    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(sessionUser)
    );


    sessionStorage.setItem(
        LOGGED_IN_USER_KEY,
        JSON.stringify(sessionUser)
    );


    if (rememberUser) {

        localStorage.setItem(
            REMEMBERED_EMAIL_KEY,
            user.email
        );

    } else {

        localStorage.removeItem(
            REMEMBERED_EMAIL_KEY
        );
    }
}


// ===============================================
// PASSWORD TOGGLE
// ===============================================

function togglePasswordField(
    inputId,
    iconElement
) {

    var passwordInput =
        document.getElementById(inputId);

    if (
        !passwordInput ||
        !iconElement
    ) {
        return;
    }


    if (
        passwordInput.type === "password"
    ) {

        passwordInput.type = "text";

        iconElement.classList.remove(
            "fa-eye"
        );

        iconElement.classList.add(
            "fa-eye-slash"
        );

    } else {

        passwordInput.type = "password";

        iconElement.classList.remove(
            "fa-eye-slash"
        );

        iconElement.classList.add(
            "fa-eye"
        );
    }
}


// ===============================================
// LOGIN PASSWORD SHOW / HIDE
// ===============================================

function showPassword() {

    var eyeIcon =
        document.querySelector(
            "#password + .password-toggle-button .eye-icon, .eye-icon"
        );

    togglePasswordField(
        "password",
        eyeIcon
    );
}


// ===============================================
// REGISTER PASSWORD SHOW / HIDE
// ===============================================

function showRegisterPassword() {

    var registerEyeIcon =
        document.getElementById(
            "registerEyeIcon"
        );

    togglePasswordField(
        "registerPassword",
        registerEyeIcon
    );
}


// ===============================================
// NEW PASSWORD BUTTONS
// ===============================================

var registerPasswordButton =
    document.getElementById(
        "registerPasswordButton"
    );

if (registerPasswordButton) {

    registerPasswordButton.addEventListener(
        "click",
        function () {

            var icon =
                registerPasswordButton
                    .querySelector("i");

            togglePasswordField(
                "registerPassword",
                icon
            );
        }
    );
}


var confirmPasswordButton =
    document.getElementById(
        "confirmPasswordButton"
    );

if (confirmPasswordButton) {

    confirmPasswordButton.addEventListener(
        "click",
        function () {

            var icon =
                confirmPasswordButton
                    .querySelector("i");

            togglePasswordField(
                "confirmPassword",
                icon
            );
        }
    );
}


// ===============================================
// LOAD REMEMBERED EMAIL
// ===============================================

var loginEmailInput =
    document.getElementById("email");

var rememberMeCheckbox =
    document.getElementById("rememberMe");

var rememberedEmail =
    localStorage.getItem(
        REMEMBERED_EMAIL_KEY
    );

if (
    loginEmailInput &&
    rememberedEmail
) {

    loginEmailInput.value =
        rememberedEmail;

    if (rememberMeCheckbox) {

        rememberMeCheckbox.checked =
            true;
    }
}


// ===============================================
// LOGIN FORM
// ===============================================

var loginForm =
    document.getElementById(
        "loginForm"
    );

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            var emailInput =
                document.getElementById(
                    "email"
                );

            var passwordInput =
                document.getElementById(
                    "password"
                );

            var loginButton =
                document.getElementById(
                    "loginButton"
                );


            var email =
                emailInput
                    ? emailInput.value
                        .trim()
                        .toLowerCase()
                    : "";

            var password =
                passwordInput
                    ? passwordInput.value
                    : "";

            var rememberUser =
                rememberMeCheckbox
                    ? rememberMeCheckbox.checked
                    : false;


            if (
                email === "" ||
                password === ""
            ) {

                alert(
                    "Please enter your email and password."
                );

                return;
            }


            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;
            }


            var registeredUsers =
                getRegisteredUsers();


            var matchedUser =
                registeredUsers.find(
                    function (user) {

                        return (
                            user.email
                                .toLowerCase() ===
                                email &&
                            user.password ===
                                password
                        );
                    }
                );


            if (!matchedUser) {

                alert(
                    "Invalid email or password. Please register first or check your login details."
                );

                return;
            }


            var originalButtonContent =
                loginButton
                    ? loginButton.innerHTML
                    : "Login";


            if (loginButton) {

                loginButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Logging in...
                `;

                loginButton.disabled =
                    true;
            }


            setTimeout(function () {

                saveLoginSession(
                    matchedUser,
                    rememberUser
                );


                alert(
                    "Login successful!"
                );


                window.location.href =
                    "dashboard.html";

            }, 1000);


            setTimeout(function () {

                if (loginButton) {

                    loginButton.innerHTML =
                        originalButtonContent;

                    loginButton.disabled =
                        false;
                }

            }, 2000);

        }
    );
}


// ===============================================
// REGISTER FORM
// ===============================================

var registerForm =
    document.getElementById(
        "registerForm"
    );

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            var fullNameInput =
                document.getElementById(
                    "fullName"
                );

            var emailInput =
                document.getElementById(
                    "registerEmail"
                );

            var passwordInput =
                document.getElementById(
                    "registerPassword"
                );

            var confirmPasswordInput =
                document.getElementById(
                    "confirmPassword"
                );

            var termsInput =
                document.getElementById(
                    "terms"
                );

            var registerButton =
                document.getElementById(
                    "registerButton"
                );


            var fullName =
                fullNameInput
                    ? fullNameInput.value.trim()
                    : "";

            var email =
                emailInput
                    ? emailInput.value
                        .trim()
                        .toLowerCase()
                    : "";

            var password =
                passwordInput
                    ? passwordInput.value
                    : "";

            var confirmPassword =
                confirmPasswordInput
                    ? confirmPasswordInput.value
                    : "";

            var termsAccepted =
                termsInput
                    ? termsInput.checked
                    : false;


            if (
                fullName === "" ||
                email === "" ||
                password === "" ||
                confirmPassword === ""
            ) {

                alert(
                    "Please complete all fields."
                );

                return;
            }


            if (
                fullName.length < 2
            ) {

                alert(
                    "Please enter a valid full name."
                );

                return;
            }


            var emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(email)
            ) {

                alert(
                    "Please enter a valid email address."
                );

                return;
            }


            if (
                password.length < 6
            ) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;
            }


            if (
                password !==
                confirmPassword
            ) {

                alert(
                    "Passwords do not match."
                );

                return;
            }


            if (!termsAccepted) {

                alert(
                    "Please agree to the Terms and Privacy Policy."
                );

                return;
            }


            var registeredUsers =
                getRegisteredUsers();


            var userAlreadyExists =
                registeredUsers.some(
                    function (user) {

                        return (
                            user.email
                                .toLowerCase() ===
                            email
                        );
                    }
                );


            if (userAlreadyExists) {

                alert(
                    "An account with this email already exists. Please login."
                );

                return;
            }


            var newUser = {

                id:
                    Date.now().toString(),

                name:
                    fullName,

                email:
                    email,

                password:
                    password,

                initials:
                    createUserInitials(
                        fullName
                    ),

                loginMethod:
                    "email",

                profileImage:
                    "",

                createdAt:
                    Date.now()
            };


            registeredUsers.push(
                newUser
            );


            saveRegisteredUsers(
                registeredUsers
            );


            var originalButtonContent =
                registerButton
                    ? registerButton.innerHTML
                    : "Create Account";


            if (registerButton) {

                registerButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Creating Account...
                `;

                registerButton.disabled =
                    true;
            }


            setTimeout(function () {

                localStorage.setItem(
                    REMEMBERED_EMAIL_KEY,
                    email
                );


                alert(
                    "Account created successfully! Please login."
                );


                window.location.href =
                    "login.html";

            }, 1000);


            setTimeout(function () {

                if (registerButton) {

                    registerButton.innerHTML =
                        originalButtonContent;

                    registerButton.disabled =
                        false;
                }

            }, 2000);

        }
    );
}


// ===============================================
// GOOGLE LOGIN - DEMO
// ===============================================

var googleLoginButton =
    document.getElementById(
        "googleLoginButton"
    );

if (googleLoginButton) {

    googleLoginButton.addEventListener(
        "click",
        function () {

            var originalButtonContent =
                googleLoginButton.innerHTML;


            googleLoginButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Signing in...
            `;

            googleLoginButton.disabled =
                true;


            setTimeout(function () {

                var googleUser = {

                    id:
                        "google-demo-user",

                    name:
                        "Google User",

                    email:
                        "googleuser@gmail.com",

                    initials:
                        "GU",

                    loginMethod:
                        "google",

                    profileImage:
                        "",

                    createdAt:
                        Date.now()
                };


                saveLoginSession(
                    googleUser,
                    true
                );


                alert(
                    "Google login successful!"
                );


                window.location.href =
                    "dashboard.html";

            }, 1200);


            setTimeout(function () {

                googleLoginButton.innerHTML =
                    originalButtonContent;

                googleLoginButton.disabled =
                    false;

            }, 2200);

        }
    );
}
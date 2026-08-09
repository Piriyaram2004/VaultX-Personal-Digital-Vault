// ===============================================
// VaultX - Authentication JavaScript
// auth.js
// ===============================================

// ===============================================
// API CONFIGURATION
// ===============================================

const API_BASE_URL = "https://localhost:7241";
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

    role:
        user.role || "User",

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

// ===============================================
// LOGIN FORM - BACKEND API
// ===============================================

var loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        var emailInput =
            document.getElementById("email");

        var passwordInput =
            document.getElementById("password");

        var loginButton =
            document.getElementById("loginButton");

        var rememberMeCheckbox =
            document.getElementById("rememberMe");

        var email =
            emailInput
                ? emailInput.value.trim().toLowerCase()
                : "";

        var password =
            passwordInput
                ? passwordInput.value
                : "";

        var rememberUser =
            rememberMeCheckbox
                ? rememberMeCheckbox.checked
                : false;


        // -------------------------------
        // BASIC VALIDATION
        // -------------------------------

        if (email === "" || password === "") {

            VaultXToast.warning(
                "Please enter your email and password."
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

            loginButton.disabled = true;
        }


        try {

            // -------------------------------
            // CALL BACKEND LOGIN API
            // -------------------------------

            const response = await fetch(
                `${API_BASE_URL}/api/Auth/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );


            const data = await response.json();


            // -------------------------------
            // LOGIN FAILED
            // -------------------------------

            if (!response.ok) {

                VaultXToast.error(
                    data.message ||
                    "Invalid email or password."
                );

                return;
            }


            // -------------------------------
            // SAVE JWT TOKEN
            // -------------------------------

            localStorage.setItem(
                "vaultxToken",
                data.token
            );


            // -------------------------------
            // SAVE USER INFORMATION
            // -------------------------------

            var user = {

                id: data.user.id,

                name:
                    data.user.firstName +
                    " " +
                    data.user.lastName,

                email:
                    data.user.email,

                role:
                    data.user.role,

                initials:
                    createUserInitials(
                        data.user.firstName +
                        " " +
                        data.user.lastName
                    ),

                loginMethod:
                    "email",

                profileImage:
                    ""
            };


            saveLoginSession(
                user,
                rememberUser
            );


            // -------------------------------
            // REMEMBER EMAIL
            // -------------------------------

            if (rememberUser) {

                localStorage.setItem(
                    REMEMBERED_EMAIL_KEY,
                    email
                );

            } else {

                localStorage.removeItem(
                    REMEMBERED_EMAIL_KEY
                );
            }


            VaultXToast.success(
                "Login successful!"
            );


            // -------------------------------
            // REDIRECT
            // -------------------------------

setTimeout(function () {

    if (
        data.user.role &&
        data.user.role.toLowerCase() === "admin"
    ) {
        window.location.href =
            "admin-dashboard.html";
    } else {
        window.location.href =
            "dashboard.html";
    }

}, 1000);

        } catch (error) {

            console.error(
                "Login API error:",
                error
            );

            VaultXToast.error(
                "Unable to connect to the server."
            );

        } finally {

            if (loginButton) {

                loginButton.innerHTML =
                    originalButtonContent;

                loginButton.disabled =
                    false;
            }
        }

    });
}

// ===============================================
// REGISTER FORM
// ===============================================

// ===============================================
// REGISTER FORM - BACKEND API
// ===============================================

var registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            var fullNameInput =
                document.getElementById("fullName");

            var emailInput =
                document.getElementById("registerEmail");

            var passwordInput =
                document.getElementById("registerPassword");

            var confirmPasswordInput =
                document.getElementById("confirmPassword");

            var termsInput =
                document.getElementById("terms");

            var registerButton =
                document.getElementById("registerButton");


            var fullName =
                fullNameInput
                    ? fullNameInput.value.trim()
                    : "";

            var email =
                emailInput
                    ? emailInput.value.trim().toLowerCase()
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


            // ===============================================
            // VALIDATION
            // ===============================================

            if (
                fullName === "" ||
                email === "" ||
                password === "" ||
                confirmPassword === ""
            ) {

                VaultXToast.warning(
                    "Please complete all fields."
                );

                return;
            }


            if (fullName.length < 2) {

                VaultXToast.warning(
                    "Please enter a valid full name."
                );

                return;
            }


            var emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                VaultXToast.warning(
                    "Please enter a valid email address."
                );

                return;
            }


            if (password.length < 6) {

                VaultXToast.warning(
                    "Password must contain at least 6 characters."
                );

                return;
            }


            if (password !== confirmPassword) {

                VaultXToast.warning(
                    "Passwords do not match."
                );

                return;
            }


            if (!termsAccepted) {

                VaultXToast.warning(
                    "Please agree to the Terms and Privacy Policy."
                );

                return;
            }


            // ===============================================
            // SPLIT FULL NAME
            // ===============================================

            var nameParts =
                fullName.split(/\s+/);

            var firstName =
                nameParts[0];

            var lastName =
                nameParts.length > 1
                    ? nameParts.slice(1).join(" ")
                    : "-";


            var originalButtonContent =
                registerButton
                    ? registerButton.innerHTML
                    : "Create Account";


            if (registerButton) {

                registerButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Creating Account...
                `;

                registerButton.disabled = true;
            }


            try {

                // ===============================================
                // CALL BACKEND REGISTER API
                // ===============================================

                const response = await fetch(
                    `${API_BASE_URL}/api/Auth/register`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            firstName: firstName,
                            lastName: lastName,
                            email: email,
                            password: password,
                            confirmPassword: confirmPassword
                        })
                    }
                );


                const data =
                    await response.json();


                // ===============================================
                // REGISTER FAILED
                // ===============================================

                if (!response.ok) {

                    VaultXToast.error(
                        data.message ||
                        "Unable to create account."
                    );

                    return;
                }


                // ===============================================
                // REGISTER SUCCESS
                // ===============================================

                localStorage.setItem(
                    REMEMBERED_EMAIL_KEY,
                    email
                );


                VaultXToast.success(
                    data.message ||
                    "Account created successfully!"
                );


                setTimeout(function () {

                    window.location.href =
                        "login.html";

                }, 1200);


            } catch (error) {

                console.error(
                    "Registration API error:",
                    error
                );

                VaultXToast.error(
                    "Unable to connect to the server."
                );

            } finally {

                if (registerButton) {

                    registerButton.innerHTML =
                        originalButtonContent;

                    registerButton.disabled =
                        false;
                }
            }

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


                VaultXToast.success(
    "Google login successful!"
);


                setTimeout(function () {

    window.location.href =
        "dashboard.html";

}, 1200);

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
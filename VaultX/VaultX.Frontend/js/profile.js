// ======================================
// VaultX - Dynamic Profile System
// profile.js
// ======================================


// ======================================
// STORAGE KEYS
// ======================================

var REGISTERED_USERS_KEY =
    "vaultxRegisteredUsers";

var CURRENT_USER_KEY =
    "vaultxCurrentUser";

var LOGGED_IN_USER_KEY =
    "vaultxLoggedInUser";


// ======================================
// GET ELEMENTS
// ======================================

var editProfileButton =
    document.getElementById("editProfileButton");

var cancelProfileButton =
    document.getElementById("cancelProfileButton");

var profileForm =
    document.getElementById("profileForm");

var profileFormButtons =
    document.getElementById("profileFormButtons");

var profileInputs =
    profileForm
        ? profileForm.querySelectorAll("input")
        : [];

var profileDisplayName =
    document.getElementById("profileDisplayName");

var profileDisplayEmail =
    document.getElementById("profileDisplayEmail");

var fullName =
    document.getElementById("fullName");

var profileEmail =
    document.getElementById("profileEmail");

var profileAvatar =
    document.getElementById("profileAvatar");

var profileImageInput =
    document.getElementById("profileImageInput");

var changePhotoButton =
    document.getElementById("changePhotoButton");

var passwordForm =
    document.getElementById("passwordForm");


// ======================================
// COMMON NOTIFICATION FUNCTION
// ======================================

function addProfileNotification(
    title,
    message,
    type
) {
    if (
        window.VaultXNotifications &&
        typeof window.VaultXNotifications.add === "function"
    ) {
        window.VaultXNotifications.add(
            title,
            message,
            type
        );
    }
}


// ======================================
// GET CURRENT USER
// ======================================

function getCurrentUser() {

    var sessionUser =
        sessionStorage.getItem(
            LOGGED_IN_USER_KEY
        );

    var localUser =
        localStorage.getItem(
            CURRENT_USER_KEY
        );

    var savedUser =
        sessionUser || localUser;

    if (!savedUser) {
        return null;
    }

    try {

        return JSON.parse(
            savedUser
        );

    } catch (error) {

        console.error(
            "Unable to load current user:",
            error
        );

        return null;
    }
}


// ======================================
// CREATE INITIALS
// ======================================

function createInitials(name) {

    var words =
        String(name || "")
            .trim()
            .split(/\s+/);

    var initials = "";

    words.forEach(function (word) {

        if (word.length > 0) {

            initials +=
                word
                    .charAt(0)
                    .toUpperCase();
        }
    });

    return (
        initials.substring(0, 2) ||
        "U"
    );
}


// ======================================
// SAVE CURRENT USER
// ======================================

function saveCurrentUser(user) {

    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
    );

    sessionStorage.setItem(
        LOGGED_IN_USER_KEY,
        JSON.stringify(user)
    );
}


// ======================================
// UPDATE REGISTERED USER
// ======================================

function updateRegisteredUser(
    updatedUser
) {

    var savedUsers =
        localStorage.getItem(
            REGISTERED_USERS_KEY
        );

    if (!savedUsers) {
        return;
    }

    try {

        var users =
            JSON.parse(savedUsers);

        if (!Array.isArray(users)) {
            return;
        }

        var updatedUsers =
            users.map(function (user) {

                if (
                    user.id === updatedUser.id ||
                    user.email.toLowerCase() ===
                    updatedUser.email.toLowerCase()
                ) {

                    return {
                        ...user,
                        name:
                            updatedUser.name,
                        email:
                            updatedUser.email,
                        initials:
                            updatedUser.initials,
                        profileImage:
                            updatedUser.profileImage || ""
                    };
                }

                return user;
            });

        localStorage.setItem(
            REGISTERED_USERS_KEY,
            JSON.stringify(updatedUsers)
        );

    } catch (error) {

        console.error(
            "Unable to update registered user:",
            error
        );
    }
}


// ======================================
// LOAD PROFILE DATA
// ======================================

function loadProfileData() {

    var currentUser =
        getCurrentUser();

    if (!currentUser) {
        return;
    }

    if (fullName) {
        fullName.value =
            currentUser.name || "";
    }

    if (profileEmail) {
        profileEmail.value =
            currentUser.email || "";
    }

    if (profileDisplayName) {
        profileDisplayName.innerText =
            currentUser.name || "User";
    }

    if (profileDisplayEmail) {
        profileDisplayEmail.innerText =
            currentUser.email || "";
    }

    if (profileAvatar) {

        if (currentUser.profileImage) {

            profileAvatar.innerHTML = `
                <img
                    src="${currentUser.profileImage}"
                    alt="Profile photo">
            `;

        } else {

            profileAvatar.innerText =
                currentUser.initials ||
                createInitials(
                    currentUser.name
                );
        }
    }
}


// ======================================
// ENABLE EDIT MODE
// ======================================

if (
    editProfileButton &&
    profileFormButtons
) {
    editProfileButton.addEventListener(
        "click",
        function () {

            profileInputs.forEach(
                function (input) {

                    input.disabled =
                        false;
                }
            );

            profileFormButtons.classList.add(
                "show-buttons"
            );

            editProfileButton.style.display =
                "none";
        }
    );
}


// ======================================
// CANCEL EDIT
// ======================================

if (
    cancelProfileButton &&
    profileFormButtons &&
    editProfileButton
) {
    cancelProfileButton.addEventListener(
        "click",
        function () {

            loadProfileData();

            profileInputs.forEach(
                function (input) {

                    input.disabled =
                        true;
                }
            );

            profileFormButtons.classList.remove(
                "show-buttons"
            );

            editProfileButton.style.display =
                "inline-block";
        }
    );
}


// ======================================
// SAVE PROFILE
// ======================================

if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            var currentUser =
                getCurrentUser();

            if (!currentUser) {

                alert(
                    "No logged-in user found."
                );

                return;
            }

            var newName =
                fullName
                    ? fullName.value.trim()
                    : "";

            var newEmail =
                profileEmail
                    ? profileEmail.value
                        .trim()
                        .toLowerCase()
                    : "";

            if (
                newName === "" ||
                newEmail === ""
            ) {

                alert(
                    "Please enter your name and email."
                );

                return;
            }

            var emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailPattern.test(
                    newEmail
                )
            ) {

                alert(
                    "Please enter a valid email address."
                );

                return;
            }

            currentUser.name =
                newName;

            currentUser.email =
                newEmail;

            currentUser.initials =
                createInitials(
                    newName
                );

            saveCurrentUser(
                currentUser
            );

            updateRegisteredUser(
                currentUser
            );

            profileInputs.forEach(
                function (input) {

                    input.disabled =
                        true;
                }
            );

            if (profileDisplayName) {

                profileDisplayName.innerText =
                    newName;
            }

            if (profileDisplayEmail) {

                profileDisplayEmail.innerText =
                    newEmail;
            }

            updateAvatarLetters();

            if (profileFormButtons) {

                profileFormButtons.classList.remove(
                    "show-buttons"
                );
            }

            if (editProfileButton) {

                editProfileButton.style.display =
                    "inline-block";
            }

            addProfileNotification(
                "Profile Updated",
                "Your personal information was updated successfully.",
                "profile"
            );

            alert(
                "Profile updated successfully!"
            );
        }
    );
}


// ======================================
// UPDATE INITIALS
// ======================================

function updateAvatarLetters() {

    if (
        !profileAvatar ||
        !fullName
    ) {
        return;
    }

    var currentUser =
        getCurrentUser();

    if (
        currentUser &&
        currentUser.profileImage
    ) {

        profileAvatar.innerHTML = `
            <img
                src="${currentUser.profileImage}"
                alt="Profile photo">
        `;

        return;
    }

    profileAvatar.innerText =
        createInitials(
            fullName.value
        );
}


// ======================================
// PROFILE IMAGE
// ======================================

if (
    changePhotoButton &&
    profileImageInput
) {

    changePhotoButton.addEventListener(
        "click",
        function () {

            profileImageInput.click();
        }
    );
}


if (
    profileImageInput &&
    profileAvatar
) {

    profileImageInput.addEventListener(
        "change",
        function () {

            if (
                profileImageInput.files.length === 0
            ) {
                return;
            }

            var selectedFile =
                profileImageInput.files[0];

            if (
                !selectedFile.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "Please select a valid image file."
                );

                return;
            }

            if (
                selectedFile.size >
                2 * 1024 * 1024
            ) {

                alert(
                    "Profile image must be smaller than 2 MB."
                );

                return;
            }

            var reader =
                new FileReader();

            reader.onload =
                function (event) {

                    var currentUser =
                        getCurrentUser();

                    if (!currentUser) {
                        return;
                    }

                    currentUser.profileImage =
                        event.target.result;

                    saveCurrentUser(
                        currentUser
                    );

                    updateRegisteredUser(
                        currentUser
                    );

                    profileAvatar.innerHTML = `
                        <img
                            src="${event.target.result}"
                            alt="Profile photo">
                    `;

                    addProfileNotification(
                        "Profile Photo Updated",
                        "Your profile photo was changed successfully.",
                        "profile"
                    );

                    alert(
                        "Profile photo updated successfully!"
                    );
                };

            reader.readAsDataURL(
                selectedFile
            );
        }
    );
}


// ======================================
// PASSWORD SHOW / HIDE
// ======================================

var passwordButtons =
    document.querySelectorAll(
        ".profile-password-toggle"
    );

passwordButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                var input =
                    document.getElementById(
                        button.dataset.target
                    );

                var icon =
                    button.querySelector("i");

                if (!input || !icon) {
                    return;
                }

                if (
                    input.type === "password"
                ) {

                    input.type =
                        "text";

                    icon.classList.remove(
                        "fa-eye"
                    );

                    icon.classList.add(
                        "fa-eye-slash"
                    );

                } else {

                    input.type =
                        "password";

                    icon.classList.remove(
                        "fa-eye-slash"
                    );

                    icon.classList.add(
                        "fa-eye"
                    );
                }
            }
        );
    }
);


// ======================================
// UPDATE REGISTERED PASSWORD
// ======================================

function updateRegisteredPassword(
    currentUser,
    newPassword
) {

    var savedUsers =
        localStorage.getItem(
            REGISTERED_USERS_KEY
        );

    if (!savedUsers) {
        return false;
    }

    try {

        var users =
            JSON.parse(savedUsers);

        var userFound =
            false;

        var updatedUsers =
            users.map(function (user) {

                if (
                    user.id ===
                    currentUser.id
                ) {

                    userFound =
                        true;

                    return {
                        ...user,
                        password:
                            newPassword
                    };
                }

                return user;
            });

        localStorage.setItem(
            REGISTERED_USERS_KEY,
            JSON.stringify(updatedUsers)
        );

        return userFound;

    } catch (error) {

        console.error(
            "Unable to update password:",
            error
        );

        return false;
    }
}


// ======================================
// CHANGE PASSWORD
// ======================================

if (passwordForm) {

    passwordForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            var currentPassword =
                document.getElementById(
                    "currentPassword"
                );

            var newPassword =
                document.getElementById(
                    "newPassword"
                );

            var confirmPassword =
                document.getElementById(
                    "confirmNewPassword"
                );

            if (
                !currentPassword ||
                !newPassword ||
                !confirmPassword
            ) {
                return;
            }

            if (
                currentPassword.value === "" ||
                newPassword.value === "" ||
                confirmPassword.value === ""
            ) {

                alert(
                    "Please fill all password fields."
                );

                return;
            }

            if (
                newPassword.value !==
                confirmPassword.value
            ) {

                alert(
                    "New passwords do not match."
                );

                return;
            }

            if (
                newPassword.value.length < 8
            ) {

                alert(
                    "Password must contain at least 8 characters."
                );

                return;
            }

            var currentUser =
                getCurrentUser();

            if (!currentUser) {

                alert(
                    "No logged-in user found."
                );

                return;
            }

            var savedUsers =
                localStorage.getItem(
                    REGISTERED_USERS_KEY
                );

            var registeredUsers =
                savedUsers
                    ? JSON.parse(savedUsers)
                    : [];

            var registeredUser =
                registeredUsers.find(
                    function (user) {

                        return (
                            user.id ===
                            currentUser.id
                        );
                    }
                );

            if (
                registeredUser &&
                registeredUser.password !==
                currentPassword.value
            ) {

                alert(
                    "Current password is incorrect."
                );

                return;
            }

            updateRegisteredPassword(
                currentUser,
                newPassword.value
            );

            addProfileNotification(
                "Password Updated",
                "Your account password was changed successfully.",
                "security"
            );

            alert(
                "Password updated successfully!"
            );

            passwordForm.reset();
        }
    );
}


// ======================================
// PAGE LOAD
// ======================================

loadProfileData();
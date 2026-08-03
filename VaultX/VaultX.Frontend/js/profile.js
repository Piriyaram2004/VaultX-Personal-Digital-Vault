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
                    input.disabled = false;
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

            profileInputs.forEach(
                function (input) {
                    input.disabled = true;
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

            profileInputs.forEach(
                function (input) {
                    input.disabled = true;
                }
            );

            if (
                profileDisplayName &&
                fullName
            ) {
                profileDisplayName.innerText =
                    fullName.value;
            }

            if (
                profileDisplayEmail &&
                profileEmail
            ) {
                profileDisplayEmail.innerText =
                    profileEmail.value;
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

    if (
        profileAvatar.querySelector("img")
    ) {
        return;
    }

    var names =
        fullName.value.trim().split(" ");

    var initials = "";

    names.forEach(function (word) {

        if (word.length > 0) {
            initials +=
                word.charAt(0).toUpperCase();
        }
    });

    profileAvatar.innerText =
        initials.substring(0, 2);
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
                !selectedFile.type.startsWith("image/")
            ) {
                alert(
                    "Please select a valid image file."
                );
                return;
            }

            var reader =
                new FileReader();

            reader.onload =
                function (event) {

                    profileAvatar.innerHTML =
                        "<img src='" +
                        event.target.result +
                        "' alt='Profile photo'>";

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
                    input.type = "text";

                    icon.classList.remove(
                        "fa-eye"
                    );

                    icon.classList.add(
                        "fa-eye-slash"
                    );
                } else {
                    input.type = "password";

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

updateAvatarLetters();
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
if (profileAvatar) {
    profileAvatar.style.overflow = "hidden";
    profileAvatar.style.borderRadius = "50%";
}
var profileImageInput =
    document.getElementById("profileImageInput");

var changePhotoButton =
    document.getElementById("changePhotoButton");
var topUserAvatar =
    document.getElementById("topUserAvatar");

var topUserName =
    document.getElementById("topUserName");

var topUserRole =
    document.getElementById("topUserRole");

var accountType =
    document.getElementById("accountType");

var memberSince =
    document.getElementById("memberSince");

var lastLogin =
    document.getElementById("lastLogin");

var accountStatus =
    document.getElementById("accountStatus");
var passwordForm =
    document.getElementById("passwordForm");

var profileFolderCount =
    document.getElementById("profileFolderCount");

var profileDocumentCount =
    document.getElementById("profileDocumentCount");

var profileCredentialCount =
    document.getElementById("profileCredentialCount");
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
                alt="Profile photo"
                style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%;
                    display: block;
                ">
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
        async function (event) {

            event.preventDefault();

            var token =
                localStorage.getItem("vaultxToken");

            if (!token) {
                VaultXToast.error(
                    "Authentication token not found."
                );
                return;
            }

            var newName =
                fullName
                    ? fullName.value.trim()
                    : "";

            var newEmail =
                profileEmail
                    ? profileEmail.value.trim()
                    : "";

            var phoneInput =
                document.getElementById("phoneNumber");

            var dobInput =
                document.getElementById("dateOfBirth");

            var addressInput =
                document.getElementById("address");

            var phoneValue =
                phoneInput
                    ? phoneInput.value.trim()
                    : "";

            var dobValue =
                dobInput
                    ? dobInput.value
                    : "";

            var addressValue =
                addressInput
                    ? addressInput.value.trim()
                    : "";

            if (
                newName === "" ||
                newEmail === ""
            ) {
                VaultXToast.warning(
                    "Please enter your name and email."
                );
                return;
            }

            try {

                var response =
                    await fetch(
                        "https://localhost:7241/api/Profile",
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    "Bearer " + token
                            },

                            body: JSON.stringify({
                                fullName: newName,
                                email: newEmail,
                                phoneNumber: phoneValue,
                                dateOfBirth:
                                    dobValue || null,
                                address: addressValue
                            })
                        }
                    );

                if (response.status === 401) {

                    localStorage.removeItem(
                        "vaultxToken"
                    );

                    window.location.href =
                        "login.html";

                    return;
                }

                if (!response.ok) {

                    var errorText =
                        await response.text();

                    console.error(
                        "Profile update failed:",
                        errorText
                    );

                    VaultXToast.error(
                        "Unable to update profile."
                    );

                    return;
                }

 var result =
    await response.json();

var updatedProfile =
    result.profile;

                if (fullName) {
                    fullName.value =
                        updatedProfile.fullName ||
                        newName;
                }

                if (profileEmail) {
                    profileEmail.value =
                        updatedProfile.email ||
                        newEmail;
                }

                if (profileDisplayName) {
                    profileDisplayName.innerText =
                        updatedProfile.fullName ||
                        newName;
                }

                if (profileDisplayEmail) {
                    profileDisplayEmail.innerText =
                        updatedProfile.email ||
                        newEmail;
                }

                profileInputs.forEach(
                    function (input) {
                        input.disabled = true;
                    }
                );

                if (profileFormButtons) {
                    profileFormButtons.classList.remove(
                        "show-buttons"
                    );
                }

                if (editProfileButton) {
                    editProfileButton.style.display =
                        "inline-block";
                }

                updateAvatarLetters();

                VaultXToast.success(
                    "Profile updated successfully!"
                );
            }
            catch (error) {

                console.error(
                    "Profile update error:",
                    error
                );

                VaultXToast.error(
                    "Unable to connect to server."
                );
            }
        }
    );
}// ======================================
// LOAD PROFILE FROM BACKEND
// ======================================

async function loadProfileFromBackend() {

    var token =
        localStorage.getItem("vaultxToken");

    if (!token) {
        return;
    }

    try {

        var response =
            await fetch(
                "https://localhost:7241/api/Profile",
                {
                    method: "GET",

                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );

        if (!response.ok) {
            console.error(
                "Profile request failed:",
                response.status
            );
            return;
        }

        var profile =
            await response.json();

        var phoneInput =
            document.getElementById(
                "phoneNumber"
            );

        var dobInput =
            document.getElementById(
                "dateOfBirth"
            );

        var addressInput =
            document.getElementById(
                "address"
            );

        if (fullName) {
            fullName.value =
                profile.fullName || "";
        }

        if (profileEmail) {
            profileEmail.value =
                profile.email || "";
        }

        if (phoneInput) {
            phoneInput.value =
                profile.phoneNumber || "";
        }

        if (dobInput) {

            dobInput.value =
                profile.dateOfBirth
                    ? profile.dateOfBirth.substring(
                        0,
                        10
                    )
                    : "";
        }

        if (addressInput) {
            addressInput.value =
                profile.address || "";
        }

        if (profileDisplayName) {
            profileDisplayName.innerText =
                profile.fullName || "User";
        }

        if (profileDisplayEmail) {
            profileDisplayEmail.innerText =
                profile.email || "";
        }

if (profileAvatar) {

    if (profile.profileImageUrl) {

        var imageUrl =
            profile.profileImageUrl.startsWith("http")
                ? profile.profileImageUrl
                : "https://localhost:7241" +
                  profile.profileImageUrl;

        profileAvatar.innerHTML = `
            <img
                src="${imageUrl}"
                alt="Profile photo"
                style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%;
                    display: block;
                ">
        `;

        profileAvatar.style.overflow = "hidden";
        profileAvatar.style.borderRadius = "50%";

    } else {

        profileAvatar.innerText =
            createInitials(
                profile.fullName
            );
    }
    // ======================================
// TOP RIGHT PROFILE
// ======================================

if (topUserName) {
    topUserName.innerText =
        profile.fullName || "User";
}

if (topUserRole) {
    topUserRole.innerText =
        profile.role || "User";
}

if (topUserAvatar) {

    if (profile.profileImageUrl) {

        var topImageUrl =
            profile.profileImageUrl.startsWith("http")
                ? profile.profileImageUrl
                : "https://localhost:7241" +
                  profile.profileImageUrl;

        topUserAvatar.innerHTML = `
            <img
                src="${topImageUrl}"
                alt="Profile photo"
                style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%;
                    display: block;
                ">
        `;

        topUserAvatar.style.overflow =
            "hidden";

        topUserAvatar.style.borderRadius =
            "50%";

    } else {

        topUserAvatar.innerText =
            createInitials(
                profile.fullName
            );
    }
}


// ======================================
// ACCOUNT INFORMATION
// ======================================

if (accountType) {
    accountType.innerText =
        profile.role || "User";
}

if (memberSince) {

    if (profile.createdAt) {

        var createdDate =
            new Date(profile.createdAt);

        memberSince.innerText =
            createdDate.toLocaleDateString(
                "en-US",
                {
                    month: "long",
                    year: "numeric"
                }
            );

    } else {

        memberSince.innerText = "-";
    }
}

if (lastLogin) {
    lastLogin.innerText =
        "Current Session";
}

if (accountStatus) {

    accountStatus.innerText =
        profile.isActive === false
            ? "Inactive"
            : "Active";
}
}
    }
    catch (error) {

        console.error(
            "Unable to load profile:",
            error
        );
    }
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
        alt="Profile photo"
        style="
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 50%;
            display: block;
        ">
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
        async function () {

            if (
                !profileImageInput.files ||
                profileImageInput.files.length === 0
            ) {
                return;
            }

            var selectedFile =
                profileImageInput.files[0];

            if (
                !selectedFile.type.startsWith("image/")
            ) {
                VaultXToast.warning(
                    "Please select a valid image file."
                );
                return;
            }

            if (
                selectedFile.size >
                2 * 1024 * 1024
            ) {
                VaultXToast.warning(
                    "Profile image must be smaller than 2 MB."
                );
                return;
            }

            var token =
                localStorage.getItem(
                    "vaultxToken"
                );

            if (!token) {
                VaultXToast.error(
                    "Authentication token not found."
                );
                return;
            }

            try {

                var formData =
                    new FormData();

                formData.append(
                    "file",
                    selectedFile
                );

                var response =
                    await fetch(
                        "https://localhost:7241/api/Profile/image",
                        {
                            method: "POST",

                            headers: {
                                "Authorization":
                                    "Bearer " + token
                            },

                            body: formData
                        }
                    );

                var result =
                    await response.json();

                if (!response.ok) {
                    VaultXToast.error(
                        result.message ||
                        "Unable to upload profile image."
                    );
                    return;
                }

                var imageUrl =
                    result.profileImageUrl.startsWith("http")
                        ? result.profileImageUrl
                        : "https://localhost:7241" +
                          result.profileImageUrl;

                profileAvatar.innerHTML = `
                    <img
                        src="${imageUrl}"
                        alt="Profile photo"
                        style="
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                            border-radius: 50%;
                            display: block;
                        ">
                `;

                profileAvatar.style.overflow =
                    "hidden";

                profileAvatar.style.borderRadius =
                    "50%";
if (topUserAvatar) {

    topUserAvatar.innerHTML = `
        <img
            src="${imageUrl}"
            alt="Profile photo"
            style="
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 50%;
                display: block;
            ">
    `;

    topUserAvatar.style.overflow =
        "hidden";

    topUserAvatar.style.borderRadius =
        "50%";
}
                VaultXToast.success(
                    "Profile photo updated successfully!"
                );

            }
            catch (error) {

                console.error(
                    "Profile image upload error:",
                    error
                );

                VaultXToast.error(
                    "Unable to connect to server."
                );
            }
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
        async function (event) {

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
                currentPassword.value.trim() === "" ||
                newPassword.value.trim() === "" ||
                confirmPassword.value.trim() === ""
            ) {
                VaultXToast.warning(
                    "Please fill all password fields."
                );
                return;
            }

            if (
                newPassword.value !==
                confirmPassword.value
            ) {
                VaultXToast.warning(
                    "New passwords do not match."
                );
                return;
            }

            if (newPassword.value.length < 8) {
                VaultXToast.warning(
                    "Password must contain at least 8 characters."
                );
                return;
            }

            var token =
                localStorage.getItem(
                    "vaultxToken"
                );

            if (!token) {
                VaultXToast.error(
                    "Authentication token not found."
                );
                return;
            }

            try {

                var response =
                    await fetch(
                        "https://localhost:7241/api/Profile/password",
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    "Bearer " + token
                            },

                            body: JSON.stringify({
                                currentPassword:
                                    currentPassword.value,

                                newPassword:
                                    newPassword.value
                            })
                        }
                    );

                var result = null;

                try {
                    result =
                        await response.json();
                }
                catch {
                    result = null;
                }

                if (response.status === 401) {

                    VaultXToast.error(
                        result?.message ||
                        "Current password is incorrect."
                    );

                    return;
                }

                if (!response.ok) {

                    VaultXToast.error(
                        result?.message ||
                        "Unable to update password."
                    );

                    return;
                }

                VaultXToast.success(
                    result?.message ||
                    "Password updated successfully!"
                );

                addProfileNotification(
                    "Password Updated",
                    "Your account password was changed successfully.",
                    "security"
                );

                passwordForm.reset();
            }
            catch (error) {

                console.error(
                    "Password update error:",
                    error
                );

                VaultXToast.error(
                    "Unable to connect to server."
                );
            }
        }
    );
}
// ======================================
// LOAD REAL PROFILE STATISTICS
// ======================================

async function loadProfileStatistics() {

    var token =
        localStorage.getItem("vaultxToken");

    if (!token) {
        console.error("JWT token not found.");
        return;
    }

    try {

        var headers = {
            "Authorization": "Bearer " + token
        };

        // Get folders, documents and credentials
        // from the real ASP.NET Core backend
        var responses = await Promise.all([

            fetch(
                "https://localhost:7241/api/Folder",
                {
                    method: "GET",
                    headers: headers
                }
            ),

            fetch(
                "https://localhost:7241/api/Document/search",
                {
                    method: "GET",
                    headers: headers
                }
            ),

            fetch(
                "https://localhost:7241/api/PasswordVault",
                {
                    method: "GET",
                    headers: headers
                }
            )

        ]);

        var folderResponse =
            responses[0];

        var documentResponse =
            responses[1];

        var credentialResponse =
            responses[2];


        // ======================================
        // CHECK AUTHENTICATION
        // ======================================

        if (
            folderResponse.status === 401 ||
            documentResponse.status === 401 ||
            credentialResponse.status === 401
        ) {

            console.error(
                "JWT token expired or unauthorized."
            );

            localStorage.removeItem(
                "vaultxToken"
            );

            window.location.href =
                "login.html";

            return;
        }


        // ======================================
        // FOLDER COUNT
        // ======================================

        if (folderResponse.ok) {

            var folders =
                await folderResponse.json();

            console.log(
                "Profile folders:",
                folders
            );

            if (profileFolderCount) {

                profileFolderCount.innerText =
                    Array.isArray(folders)
                        ? folders.length
                        : 0;
            }

        } else {

            console.error(
                "Folder request failed:",
                folderResponse.status
            );

            if (profileFolderCount) {
                profileFolderCount.innerText =
                    "0";
            }
        }


        // ======================================
        // DOCUMENT COUNT
        // ======================================

        if (documentResponse.ok) {

            var documents =
                await documentResponse.json();

            console.log(
                "Profile documents:",
                documents
            );

            if (profileDocumentCount) {

                profileDocumentCount.innerText =
                    Array.isArray(documents)
                        ? documents.length
                        : 0;
            }

        } else {

            console.error(
                "Document request failed:",
                documentResponse.status
            );

            if (profileDocumentCount) {
                profileDocumentCount.innerText =
                    "0";
            }
        }


        // ======================================
        // CREDENTIAL COUNT
        // ======================================

        if (credentialResponse.ok) {

            var credentials =
                await credentialResponse.json();

            console.log(
                "Profile credentials:",
                credentials
            );

            if (profileCredentialCount) {

                profileCredentialCount.innerText =
                    Array.isArray(credentials)
                        ? credentials.length
                        : 0;
            }

        } else {

            console.error(
                "Credential request failed:",
                credentialResponse.status
            );

            if (profileCredentialCount) {
                profileCredentialCount.innerText =
                    "0";
            }
        }

    } catch (error) {

        console.error(
            "Unable to load profile statistics:",
            error
        );
    }
}


// ======================================
// PAGE LOAD
// ======================================

loadProfileFromBackend();
loadProfileStatistics();
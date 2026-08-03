// ======================================
// GET ELEMENTS
// ======================================

var credentialModal =
    document.getElementById("credentialModal");

var openCredentialModal =
    document.getElementById("openCredentialModal");

var closeCredentialModal =
    document.getElementById("closeCredentialModal");

var cancelCredentialButton =
    document.getElementById("cancelCredentialButton");

var credentialForm =
    document.getElementById("credentialForm");

var credentialGrid =
    document.getElementById("credentialGrid");

var credentialSearch =
    document.getElementById("credentialSearch");

var credentialCategoryFilter =
    document.getElementById("credentialCategoryFilter");

var emptyCredentialMessage =
    document.getElementById("emptyCredentialMessage");

var modalPasswordButton =
    document.getElementById("modalPasswordButton");

var credentialPassword =
    document.getElementById("credentialPassword");


// ======================================
// OPEN MODAL
// ======================================

if (openCredentialModal) {

    openCredentialModal.addEventListener("click", function () {

        credentialModal.classList.add("show-modal");

        document.body.style.overflow = "hidden";

    });

}


// ======================================
// CLOSE MODAL
// ======================================

function closeModal() {

    credentialModal.classList.remove("show-modal");

    document.body.style.overflow = "auto";

}

if (closeCredentialModal) {

    closeCredentialModal.addEventListener(
        "click",
        closeModal
    );

}

if (cancelCredentialButton) {

    cancelCredentialButton.addEventListener(
        "click",
        closeModal
    );

}


// Close outside

window.addEventListener("click", function (event) {

    if (event.target === credentialModal) {

        closeModal();

    }

});


// Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// ======================================
// SHOW / HIDE PASSWORD
// ======================================

if (modalPasswordButton) {

    modalPasswordButton.addEventListener("click", function () {

        if (credentialPassword.type === "password") {

            credentialPassword.type = "text";

            modalPasswordButton.innerHTML =
                '<i class="fa-regular fa-eye-slash"></i>';

        }

        else {

            credentialPassword.type = "password";

            modalPasswordButton.innerHTML =
                '<i class="fa-regular fa-eye"></i>';

        }

    });

}


// ======================================
// ADD NEW CREDENTIAL
// ======================================

if (credentialForm) {

    credentialForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var website =
            document.getElementById("websiteName").value.trim();

        var category =
            document.getElementById("credentialCategory").value;

        var username =
            document.getElementById("credentialUsername").value.trim();

        var password =
            document.getElementById("credentialPassword").value.trim();

        if (
            website === "" ||
            username === "" ||
            password === ""
        ) {

            alert("Please fill all required fields.");

            return;

        }

        createCredentialCard(
            website,
            category,
            username,
            password
        );

        credentialForm.reset();

        credentialPassword.type = "password";

        modalPasswordButton.innerHTML =
            '<i class="fa-regular fa-eye"></i>';

        closeModal();

        updateCredentialCount();

        alert("Credential added successfully!");

    });

}


// ======================================
// CREATE CARD
// ======================================

function createCredentialCard(
    website,
    category,
    username,
    password
) {

    var card = document.createElement("div");

    card.className = "credential-card";

    card.setAttribute(
        "data-name",
        website.toLowerCase()
    );

    card.setAttribute(
        "data-category",
        category
    );

    card.innerHTML = `

<div class="credential-card-header">

    <div class="website-logo purple-summary">

        <i class="fa-solid fa-globe"></i>

    </div>

    <div class="credential-title">

        <h3>${website}</h3>

        <span>${category}</span>

    </div>

    <button
        class="credential-menu-button">

        <i class="fa-solid fa-ellipsis-vertical"></i>

    </button>

</div>

<div class="credential-detail">

    <label>Username / Email</label>

    <div class="credential-value-row">

        <span class="username-value">

            ${username}

        </span>

        <button
            class="copy-username-button">

            <i class="fa-regular fa-copy"></i>

        </button>

    </div>

</div>

<div class="credential-detail">

    <label>Password</label>

    <div class="credential-value-row">

        <span
            class="password-value"
            data-password="${password}">

            ••••••••••

        </span>

        <div class="credential-value-buttons">

            <button
                class="show-password-button">

                <i class="fa-regular fa-eye"></i>

            </button>

            <button
                class="copy-password-button">

                <i class="fa-regular fa-copy"></i>

            </button>

        </div>

    </div>

</div>

<div class="credential-card-footer">

    <span>

        Just now

    </span>

    <div>

        <button
            class="edit-credential-button">

            <i class="fa-regular fa-pen-to-square"></i>

            Edit

        </button>

        <button
            class="delete-credential-button">

            <i class="fa-regular fa-trash-can"></i>

        </button>

    </div>

</div>

`;

    credentialGrid.prepend(card);

}


// ======================================
// UPDATE COUNT
// ======================================

function updateCredentialCount() {

    var total =
        document.querySelectorAll(".credential-card").length;

    document.getElementById("totalCredentials").innerText =
        total;

}

// ======================================
// SEARCH AND CATEGORY FILTER
// ======================================

function filterCredentials() {

    var searchValue =
        credentialSearch.value.toLowerCase();

    var selectedCategory =
        credentialCategoryFilter.value;

    var credentialCards =
        document.querySelectorAll(".credential-card");

    var visibleCards = 0;

    credentialCards.forEach(function (card) {

        var credentialName =
            card.getAttribute("data-name").toLowerCase();

        var credentialCategory =
            card.getAttribute("data-category");

        var matchesSearch =
            credentialName.includes(searchValue);

        var matchesCategory =
            selectedCategory === "all" ||
            credentialCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";
            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });


    // Show empty message

    if (visibleCards === 0) {

        emptyCredentialMessage.style.display = "block";

    } else {

        emptyCredentialMessage.style.display = "none";

    }

}


// Search input

if (credentialSearch) {

    credentialSearch.addEventListener(
        "input",
        filterCredentials
    );

}


// Category filter

if (credentialCategoryFilter) {

    credentialCategoryFilter.addEventListener(
        "change",
        filterCredentials
    );

}


// ======================================
// COPY TEXT FUNCTION
// ======================================

function copyText(text, message) {

    navigator.clipboard.writeText(text)
        .then(function () {

            alert(message);

        })
        .catch(function () {

            alert("Unable to copy.");

        });

}


// ======================================
// CARD BUTTON ACTIONS
// ======================================

document.addEventListener("click", function (event) {

    // Find the clicked button

    var button = event.target.closest("button");

    if (!button) {
        return;
    }


    // Find the credential card

    var credentialCard =
        button.closest(".credential-card");

    if (!credentialCard) {
        return;
    }


    // Get username and password

    var usernameElement =
        credentialCard.querySelector(".username-value");

    var passwordElement =
        credentialCard.querySelector(".password-value");


    // ======================================
    // COPY USERNAME
    // ======================================

    if (
        button.classList.contains(
            "copy-username-button"
        )
    ) {

        var username =
            usernameElement.innerText.trim();

        copyText(
            username,
            "Username copied successfully!"
        );

    }


    // ======================================
    // COPY PASSWORD
    // ======================================

    if (
        button.classList.contains(
            "copy-password-button"
        )
    ) {

        var password =
            passwordElement.getAttribute(
                "data-password"
            );

        copyText(
            password,
            "Password copied successfully!"
        );

    }


    // ======================================
    // SHOW OR HIDE CARD PASSWORD
    // ======================================

    if (
        button.classList.contains(
            "show-password-button"
        )
    ) {

        var actualPassword =
            passwordElement.getAttribute(
                "data-password"
            );

        var eyeIcon =
            button.querySelector("i");


        // Password currently hidden

        if (
            passwordElement.innerText.trim() ===
            "••••••••••"
        ) {

            passwordElement.innerText =
                actualPassword;

            eyeIcon.classList.remove("fa-eye");

            eyeIcon.classList.add(
                "fa-eye-slash"
            );

            button.title = "Hide password";

        }

        // Password currently visible

        else {

            passwordElement.innerText =
                "••••••••••";

            eyeIcon.classList.remove(
                "fa-eye-slash"
            );

            eyeIcon.classList.add("fa-eye");

            button.title = "Show password";

        }

    }

});

// ======================================
// EDIT AND DELETE CREDENTIAL
// ======================================

document.addEventListener("click", function (event) {

    var button = event.target.closest("button");

    if (!button) {
        return;
    }

    var credentialCard =
        button.closest(".credential-card");

    if (!credentialCard) {
        return;
    }


    // ======================================
    // EDIT CREDENTIAL
    // ======================================

    if (
        button.classList.contains(
            "edit-credential-button"
        )
    ) {

        var titleElement =
            credentialCard.querySelector(
                ".credential-title h3"
            );

        var categoryElement =
            credentialCard.querySelector(
                ".credential-title span"
            );

        var usernameElement =
            credentialCard.querySelector(
                ".username-value"
            );

        var passwordElement =
            credentialCard.querySelector(
                ".password-value"
            );


        var currentWebsite =
            titleElement.innerText.trim();

        var currentCategory =
            categoryElement.innerText.trim();

        var currentUsername =
            usernameElement.innerText.trim();

        var currentPassword =
            passwordElement.getAttribute(
                "data-password"
            );


        var newWebsite =
            prompt(
                "Enter website or app name:",
                currentWebsite
            );

        if (
            newWebsite === null ||
            newWebsite.trim() === ""
        ) {
            return;
        }


        var newCategory =
            prompt(
                "Enter category:",
                currentCategory
            );

        if (
            newCategory === null ||
            newCategory.trim() === ""
        ) {
            return;
        }


        var newUsername =
            prompt(
                "Enter username or email:",
                currentUsername
            );

        if (
            newUsername === null ||
            newUsername.trim() === ""
        ) {
            return;
        }


        var newPassword =
            prompt(
                "Enter password:",
                currentPassword
            );

        if (
            newPassword === null ||
            newPassword.trim() === ""
        ) {
            return;
        }


        titleElement.innerText =
            newWebsite.trim();

        categoryElement.innerText =
            newCategory.trim();

        usernameElement.innerText =
            newUsername.trim();

        passwordElement.setAttribute(
            "data-password",
            newPassword.trim()
        );

        passwordElement.innerText =
            "••••••••••";


        credentialCard.setAttribute(
            "data-name",
            newWebsite.toLowerCase()
        );

        credentialCard.setAttribute(
            "data-category",
            newCategory
                .toLowerCase()
                .replaceAll(" ", "")
        );


        var eyeButton =
            credentialCard.querySelector(
                ".show-password-button"
            );

        var eyeIcon =
            eyeButton.querySelector("i");

        eyeIcon.classList.remove(
            "fa-eye-slash"
        );

        eyeIcon.classList.add(
            "fa-eye"
        );


        alert(
            "Credential updated successfully!"
        );

        filterCredentials();

    }


    // ======================================
    // DELETE CREDENTIAL
    // ======================================

    if (
        button.classList.contains(
            "delete-credential-button"
        )
    ) {

        var credentialName =
            credentialCard.querySelector(
                ".credential-title h3"
            ).innerText;

        var confirmDelete =
            confirm(
                "Are you sure you want to delete " +
                credentialName +
                "?"
            );

        if (confirmDelete) {

            credentialCard.remove();

            updateCredentialCount();

            filterCredentials();

            alert(
                "Credential deleted successfully!"
            );

        }

    }

});
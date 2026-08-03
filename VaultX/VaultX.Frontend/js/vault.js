// ======================================
// VaultX - Credential Vault
// credential-vault.js / vault.js
// ======================================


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
// COMMON NOTIFICATION FUNCTION
// ======================================

function addVaultNotification(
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
// OPEN MODAL
// ======================================

if (
    openCredentialModal &&
    credentialModal
) {

    openCredentialModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            credentialModal.classList.add(
                "show-modal"
            );

            document.body.style.overflow =
                "hidden";
        }
    );
}


// ======================================
// CLOSE MODAL
// ======================================

function closeModal() {

    if (!credentialModal) {
        return;
    }

    credentialModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "auto";
}


if (closeCredentialModal) {

    closeCredentialModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeModal();
        }
    );
}


if (cancelCredentialButton) {

    cancelCredentialButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeModal();
        }
    );
}


// Close modal when clicking outside

window.addEventListener(
    "click",
    function (event) {

        if (
            credentialModal &&
            event.target === credentialModal
        ) {
            closeModal();
        }
    }
);


// Close modal using Escape key

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            credentialModal &&
            credentialModal.classList.contains(
                "show-modal"
            )
        ) {
            closeModal();
        }
    }
);


// ======================================
// SHOW / HIDE MODAL PASSWORD
// ======================================

if (
    modalPasswordButton &&
    credentialPassword
) {

    modalPasswordButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            if (
                credentialPassword.type ===
                "password"
            ) {

                credentialPassword.type =
                    "text";

                modalPasswordButton.innerHTML =
                    '<i class="fa-regular fa-eye-slash"></i>';

            } else {

                credentialPassword.type =
                    "password";

                modalPasswordButton.innerHTML =
                    '<i class="fa-regular fa-eye"></i>';
            }
        }
    );
}


// ======================================
// ADD NEW CREDENTIAL
// ======================================

if (credentialForm) {

    credentialForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            var websiteInput =
                document.getElementById(
                    "websiteName"
                );

            var categoryInput =
                document.getElementById(
                    "credentialCategory"
                );

            var usernameInput =
                document.getElementById(
                    "credentialUsername"
                );

            var passwordInput =
                document.getElementById(
                    "credentialPassword"
                );


            var website =
                websiteInput
                    ? websiteInput.value.trim()
                    : "";

            var category =
                categoryInput
                    ? categoryInput.value
                    : "";

            var username =
                usernameInput
                    ? usernameInput.value.trim()
                    : "";

            var password =
                passwordInput
                    ? passwordInput.value.trim()
                    : "";


            if (
                website === "" ||
                category === "" ||
                username === "" ||
                password === ""
            ) {

                alert(
                    "Please fill all required fields."
                );

                return;
            }


            createCredentialCard(
                website,
                category,
                username,
                password
            );


            credentialForm.reset();


            if (credentialPassword) {

                credentialPassword.type =
                    "password";
            }


            if (modalPasswordButton) {

                modalPasswordButton.innerHTML =
                    '<i class="fa-regular fa-eye"></i>';
            }


            closeModal();

            updateCredentialCount();

            filterCredentials();


            // Credential added notification

            addVaultNotification(

                "Credential Added",

                website +
                " credential was saved securely.",

                "credential"

            );


            alert(
                "Credential added successfully!"
            );
        }
    );
}


// ======================================
// CREATE CREDENTIAL CARD
// ======================================

function createCredentialCard(
    website,
    category,
    username,
    password
) {

    if (!credentialGrid) {
        return;
    }


    var card =
        document.createElement("div");

    card.className =
        "credential-card";

    card.setAttribute(
        "data-name",
        website.toLowerCase()
    );

    card.setAttribute(
        "data-category",
        category
            .toLowerCase()
            .replaceAll(" ", "")
    );


    card.innerHTML = `

        <div class="credential-card-header">

            <div class="website-logo purple-summary">

                <i class="fa-solid fa-globe"></i>

            </div>

            <div class="credential-title">

                <h3>${escapeCredentialHtml(website)}</h3>

                <span>${escapeCredentialHtml(category)}</span>

            </div>

            <button
                type="button"
                class="credential-menu-button">

                <i class="fa-solid fa-ellipsis-vertical"></i>

            </button>

        </div>


        <div class="credential-detail">

            <label>Username / Email</label>

            <div class="credential-value-row">

                <span class="username-value">

                    ${escapeCredentialHtml(username)}

                </span>

                <button
                    type="button"
                    class="copy-username-button"
                    title="Copy username">

                    <i class="fa-regular fa-copy"></i>

                </button>

            </div>

        </div>


        <div class="credential-detail">

            <label>Password</label>

            <div class="credential-value-row">

                <span
                    class="password-value"
                    data-password="${escapeCredentialHtml(password)}">

                    ••••••••••

                </span>

                <div class="credential-value-buttons">

                    <button
                        type="button"
                        class="show-password-button"
                        title="Show password">

                        <i class="fa-regular fa-eye"></i>

                    </button>

                    <button
                        type="button"
                        class="copy-password-button"
                        title="Copy password">

                        <i class="fa-regular fa-copy"></i>

                    </button>

                </div>

            </div>

        </div>


        <div class="credential-card-footer">

            <span>Just now</span>

            <div>

                <button
                    type="button"
                    class="edit-credential-button">

                    <i class="fa-regular fa-pen-to-square"></i>

                    Edit

                </button>

                <button
                    type="button"
                    class="delete-credential-button">

                    <i class="fa-regular fa-trash-can"></i>

                </button>

            </div>

        </div>
    `;


    credentialGrid.prepend(card);
}


// ======================================
// PROTECT HTML
// ======================================

function escapeCredentialHtml(value) {

    var element =
        document.createElement("div");

    element.textContent =
        String(value);

    return element.innerHTML;
}


// ======================================
// UPDATE CREDENTIAL COUNT
// ======================================

function updateCredentialCount() {

    var total =
        document.querySelectorAll(
            ".credential-card"
        ).length;

    var totalCredentials =
        document.getElementById(
            "totalCredentials"
        );

    if (totalCredentials) {

        totalCredentials.innerText =
            total;
    }
}


// ======================================
// SEARCH AND CATEGORY FILTER
// ======================================

function filterCredentials() {

    if (!credentialGrid) {
        return;
    }


    var searchValue =
        credentialSearch
            ? credentialSearch.value
                .trim()
                .toLowerCase()
            : "";

    var selectedCategory =
        credentialCategoryFilter
            ? credentialCategoryFilter.value
            : "all";

    var credentialCards =
        document.querySelectorAll(
            ".credential-card"
        );

    var visibleCards = 0;


    credentialCards.forEach(
        function (card) {

            var credentialName =
                card.getAttribute(
                    "data-name"
                ) || "";

            var credentialCategory =
                card.getAttribute(
                    "data-category"
                ) || "";

            var matchesSearch =
                credentialName.includes(
                    searchValue
                );

            var matchesCategory =
                selectedCategory === "all" ||
                credentialCategory ===
                selectedCategory;


            if (
                matchesSearch &&
                matchesCategory
            ) {

                card.style.display =
                    "block";

                visibleCards++;

            } else {

                card.style.display =
                    "none";
            }
        }
    );


    if (emptyCredentialMessage) {

        emptyCredentialMessage.style.display =
            visibleCards === 0
                ? "block"
                : "none";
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

function copyText(
    text,
    successMessage,
    notificationTitle,
    notificationMessage,
    notificationType
) {

    if (
        navigator.clipboard &&
        navigator.clipboard.writeText
    ) {

        navigator.clipboard
            .writeText(text)

            .then(function () {

                alert(successMessage);

                addVaultNotification(
                    notificationTitle,
                    notificationMessage,
                    notificationType
                );
            })

            .catch(function () {

                alert(
                    "Unable to copy."
                );
            });

        return;
    }


    // Fallback for browsers without clipboard API

    var temporaryInput =
        document.createElement("textarea");

    temporaryInput.value =
        text;

    temporaryInput.style.position =
        "fixed";

    temporaryInput.style.opacity =
        "0";

    document.body.appendChild(
        temporaryInput
    );

    temporaryInput.select();


    try {

        document.execCommand("copy");

        alert(successMessage);

        addVaultNotification(
            notificationTitle,
            notificationMessage,
            notificationType
        );

    } catch (error) {

        alert(
            "Unable to copy."
        );
    }


    temporaryInput.remove();
}


// ======================================
// COPY AND PASSWORD ACTIONS
// ======================================

document.addEventListener(
    "click",
    function (event) {

        var button =
            event.target.closest("button");

        if (!button) {
            return;
        }


        var credentialCard =
            button.closest(
                ".credential-card"
            );

        if (!credentialCard) {
            return;
        }


        var usernameElement =
            credentialCard.querySelector(
                ".username-value"
            );

        var passwordElement =
            credentialCard.querySelector(
                ".password-value"
            );

        var websiteElement =
            credentialCard.querySelector(
                ".credential-title h3"
            );

        var websiteName =
            websiteElement
                ? websiteElement.innerText.trim()
                : "Credential";


        // ======================================
        // COPY USERNAME
        // ======================================

        if (
            button.classList.contains(
                "copy-username-button"
            )
        ) {

            var username =
                usernameElement
                    ? usernameElement.innerText.trim()
                    : "";

            copyText(

                username,

                "Username copied successfully!",

                "Username Copied",

                websiteName +
                " username was copied to clipboard.",

                "success"

            );

            return;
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
                passwordElement
                    ? passwordElement.getAttribute(
                        "data-password"
                    )
                    : "";

            copyText(

                password,

                "Password copied successfully!",

                "Password Copied",

                websiteName +
                " password was copied securely.",

                "security"

            );

            return;
        }


        // ======================================
        // SHOW OR HIDE CARD PASSWORD
        // ======================================

        if (
            button.classList.contains(
                "show-password-button"
            )
        ) {

            if (!passwordElement) {
                return;
            }


            var actualPassword =
                passwordElement.getAttribute(
                    "data-password"
                );

            var eyeIcon =
                button.querySelector("i");


            if (
                passwordElement.innerText.trim() ===
                "••••••••••"
            ) {

                passwordElement.innerText =
                    actualPassword;

                if (eyeIcon) {

                    eyeIcon.classList.remove(
                        "fa-eye"
                    );

                    eyeIcon.classList.add(
                        "fa-eye-slash"
                    );
                }

                button.title =
                    "Hide password";

            } else {

                passwordElement.innerText =
                    "••••••••••";

                if (eyeIcon) {

                    eyeIcon.classList.remove(
                        "fa-eye-slash"
                    );

                    eyeIcon.classList.add(
                        "fa-eye"
                    );
                }

                button.title =
                    "Show password";
            }

            return;
        }
    }
);


// ======================================
// EDIT AND DELETE CREDENTIAL
// ======================================

document.addEventListener(
    "click",
    function (event) {

        var button =
            event.target.closest("button");

        if (!button) {
            return;
        }


        var credentialCard =
            button.closest(
                ".credential-card"
            );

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
                titleElement
                    ? titleElement.innerText.trim()
                    : "";

            var currentCategory =
                categoryElement
                    ? categoryElement.innerText.trim()
                    : "";

            var currentUsername =
                usernameElement
                    ? usernameElement.innerText.trim()
                    : "";

            var currentPassword =
                passwordElement
                    ? passwordElement.getAttribute(
                        "data-password"
                    )
                    : "";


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
                newWebsite
                    .trim()
                    .toLowerCase()
            );

            credentialCard.setAttribute(
                "data-category",
                newCategory
                    .trim()
                    .toLowerCase()
                    .replaceAll(" ", "")
            );


            var eyeButton =
                credentialCard.querySelector(
                    ".show-password-button"
                );

            var eyeIcon =
                eyeButton
                    ? eyeButton.querySelector("i")
                    : null;


            if (eyeIcon) {

                eyeIcon.classList.remove(
                    "fa-eye-slash"
                );

                eyeIcon.classList.add(
                    "fa-eye"
                );
            }


            if (eyeButton) {

                eyeButton.title =
                    "Show password";
            }


            filterCredentials();


            // Updated notification

            addVaultNotification(

                "Credential Updated",

                newWebsite.trim() +
                " credential was updated successfully.",

                "credential"

            );


            alert(
                "Credential updated successfully!"
            );

            return;
        }


        // ======================================
        // DELETE CREDENTIAL
        // ======================================

        if (
            button.classList.contains(
                "delete-credential-button"
            )
        ) {

            var credentialNameElement =
                credentialCard.querySelector(
                    ".credential-title h3"
                );

            var credentialName =
                credentialNameElement
                    ? credentialNameElement.innerText.trim()
                    : "Credential";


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


                // Deleted notification

                addVaultNotification(

                    "Credential Deleted",

                    credentialName +
                    " credential was deleted.",

                    "delete"

                );


                alert(
                    "Credential deleted successfully!"
                );
            }
        }
    }
);


// ======================================
// INITIAL UPDATE
// ======================================

updateCredentialCount();

filterCredentials();
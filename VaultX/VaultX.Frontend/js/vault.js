// ======================================
// VaultX - Credential Vault
// credential-vault.js / vault.js
// ======================================
const API_BASE_URL = "https://localhost:7241";

const token =
    localStorage.getItem("vaultxToken");
    async function loadCredentials() {
    try {


        const response = await fetch(
            `${API_BASE_URL}/api/PasswordVault`,
            {
                method: "GET",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                }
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

            throw new Error(
                "Failed to load credentials"
            );
        }

        const credentials =
            await response.json();

        console.log(
            "Real credentials:",
            credentials
        );

        if (!credentialGrid) {
            return;
        }

        // Remove Hapi's static/demo cards
        credentialGrid.innerHTML = "";

        // Create cards using real backend data
        credentials.forEach(
            function (credential) {

                createCredentialCard(
                    credential.id,
                    credential.websiteName,
                    credential.category || "Other",
                    credential.username,
                    credential.password
                );
            }
        );

  updateCredentialStats(credentials);

        filterCredentials();

    } catch (error) {

        console.error(
            "Credential loading error:",
            error
        );

        VaultXToast.error(
            "Unable to load credentials."
        );
    }
}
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
// DELETE CREDENTIAL MODAL
// ======================================

var deleteCredentialModal =
    document.getElementById(
        "deleteCredentialModal"
    );

var deleteCredentialMessage =
    document.getElementById(
        "deleteCredentialMessage"
    );

var cancelDeleteCredentialButton =
    document.getElementById(
        "cancelDeleteCredentialButton"
    );
var confirmDeleteCredentialButton =
    document.getElementById(
        "confirmDeleteCredentialButton"
    );


var selectedCredentialCard = null;

// ======================================
// EDIT CREDENTIAL MODAL
// ======================================

var editCredentialModal =
    document.getElementById(
        "editCredentialModal"
    );

var editCredentialForm =
    document.getElementById(
        "editCredentialForm"
    );

var closeEditCredentialModal =
    document.getElementById(
        "closeEditCredentialModal"
    );

var cancelEditCredentialButton =
    document.getElementById(
        "cancelEditCredentialButton"
    );

var editWebsiteName =
    document.getElementById(
        "editWebsiteName"
    );

var editCredentialCategory =
    document.getElementById(
        "editCredentialCategory"
    );

var editCredentialUsername =
    document.getElementById(
        "editCredentialUsername"
    );

var editCredentialPassword =
    document.getElementById(
        "editCredentialPassword"
    );

var selectedEditCredentialCard =
    null;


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
// ADD NEW CREDENTIAL - BACKEND API
// ======================================

if (credentialForm) {

    credentialForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            var websiteInput =
                document.getElementById("websiteName");

            var categoryInput =
                document.getElementById("credentialCategory");

            var usernameInput =
                document.getElementById("credentialUsername");

            var passwordInput =
                document.getElementById("credentialPassword");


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

                VaultXToast.warning(
                    "Please fill all required fields."
                );

                return;
            }


            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/PasswordVault`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json",
                            "Authorization":
                                `Bearer ${token}`
                        },

                        body: JSON.stringify({
                            websiteName: website,
                            websiteUrl: "",
                            username: username,
                            password: password,
                            notes: "",
                            category: category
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

                    const errorText =
                        await response.text();

                    console.error(
                        "Credential creation failed:",
                        errorText
                    );

                    throw new Error(
                        "Failed to create credential"
                    );
                }


                const newCredential =
                    await response.json();


                console.log(
                    "Credential saved:",
                    newCredential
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


                // IMPORTANT:
                // Reload everything from the backend
                await loadCredentials();


                addVaultNotification(
                    "Credential Added",
                    website +
                    " credential was saved securely.",
                    "credential"
                );


                VaultXToast.success(
                    "Credential added successfully!"
                );

            } catch (error) {

                console.error(
                    "Add credential error:",
                    error
                );

                VaultXToast.error(
                    "Unable to add credential."
                );
            }
        }
    );
}
function getCategoryDisplayName(category) {
    const categoryNames = {
        social: "Social Media",
        email: "Email",
        education: "Education",
        work: "Work",
        finance: "Finance"
    };

    return categoryNames[
        String(category).toLowerCase()
    ] || "Other";
}
// ======================================
// CREATE CREDENTIAL CARD
// ======================================

function createCredentialCard(
    id,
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
    "data-id",
    id || ""
);
    card.setAttribute(
        "data-name",
        website.toLowerCase()
    );
    card.setAttribute(
    "data-username",
    username.toLowerCase()
);

card.setAttribute(
    "data-search",
    (
        website + " " +
        username + " " +
        category
    ).toLowerCase()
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

<span>${escapeCredentialHtml(getCategoryDisplayName(category))}</span>

            </div>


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

function updateCredentialStats(credentials = []) {

    var totalCredentials =
        document.getElementById("totalCredentials");

    var protectedAccounts =
        document.getElementById("protectedAccounts");

    var recentlyUpdated =
        document.getElementById("recentlyUpdated");

    var total = credentials.length;

    // All saved PasswordVault credentials are encrypted/protected
    var protectedCount = total;

    // Credentials created or updated within last 7 days
    var now = new Date();

    var recentCount = credentials.filter(
        function (credential) {

            var dateValue =
                credential.updatedAt ||
                credential.createdAt;

            if (!dateValue) {
                return false;
            }

            var credentialDate =
                new Date(dateValue);

            var difference =
                now - credentialDate;

            var sevenDays =
                7 * 24 * 60 * 60 * 1000;

            return difference <= sevenDays;
        }
    ).length;

    if (totalCredentials) {
        totalCredentials.textContent =
            total;
    }

    if (protectedAccounts) {
        protectedAccounts.textContent =
            protectedCount;
    }

    if (recentlyUpdated) {
        recentlyUpdated.textContent =
            recentCount;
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

          var credentialSearchText =
    card.getAttribute(
        "data-search"
    ) || "";

var credentialCategory =
    card.getAttribute(
        "data-category"
    ) || "";

var matchesSearch =
    credentialSearchText.includes(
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

                VaultXToast.success(
    successMessage
);

                addVaultNotification(
                    notificationTitle,
                    notificationMessage,
                    notificationType
                );
            })

            .catch(function () {

                VaultXToast.error(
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

        VaultXToast.success(
    successMessage
);
        addVaultNotification(
            notificationTitle,
            notificationMessage,
            notificationType
        );

    } catch (error) {

        VaultXToast.error(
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


    selectedEditCredentialCard =
        credentialCard;

if (
    !editWebsiteName ||
    !editCredentialCategory ||
    !editCredentialUsername ||
    !editCredentialPassword ||
    !editCredentialModal
) {
    console.error("Edit credential modal elements are missing from HTML.");
    VaultXToast.error("Edit form is not configured correctly.");
    return;
}
    editWebsiteName.value =
        titleElement
            ? titleElement.textContent.trim()
            : "";

editCredentialCategory.value =
    credentialCard.getAttribute("data-category") || "";

    editCredentialUsername.value =
        usernameElement
            ? usernameElement.textContent.trim()
            : "";

    editCredentialPassword.value =
        passwordElement
            ? passwordElement.getAttribute(
                "data-password"
            )
            : "";


    editCredentialModal.classList.add(
        "show-modal"
    );

    document.body.style.overflow =
        "hidden";


    setTimeout(function () {

        editWebsiteName.focus();
        editWebsiteName.select();

    }, 100);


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


            selectedCredentialCard =
    credentialCard;

if (deleteCredentialMessage) {

    deleteCredentialMessage.textContent =
        'Are you sure you want to delete "' +
        credentialName +
        '"?';
}

if (deleteCredentialModal) {

    deleteCredentialModal.classList.add(
        "show-modal"
    );

    document.body.style.overflow =
        "hidden";
}

return;
        }
    }
);


// ======================================
// CLOSE DELETE CREDENTIAL MODAL
// ======================================

function closeDeleteCredentialModal() {

    if (!deleteCredentialModal) {
        return;
    }

    deleteCredentialModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "";

    selectedCredentialCard =
        null;
}


// ======================================
// CANCEL DELETE CREDENTIAL
// ======================================

if (cancelDeleteCredentialButton) {

    cancelDeleteCredentialButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeDeleteCredentialModal();
        }
    );
}


// // ======================================
// DELETE CREDENTIAL FROM BACKEND
// ======================================

async function deleteSelectedCredential() {

    if (!selectedCredentialCard) {

        VaultXToast.error(
            "No credential selected."
        );

        return;
    }


    const credentialId =
        selectedCredentialCard.dataset.id;


    if (!credentialId) {

        VaultXToast.error(
            "Credential ID not found."
        );

        return;
    }


    var credentialNameElement =
        selectedCredentialCard.querySelector(
            ".credential-title h3"
        );


    var credentialName =
        credentialNameElement
            ? credentialNameElement.textContent.trim()
            : "Credential";


    try {

        const response = await fetch(
            `${API_BASE_URL}/api/PasswordVault/${credentialId}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                }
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

            const errorText =
                await response.text();

            console.error(
                "Delete failed:",
                errorText
            );

            throw new Error(
                "Failed to delete credential."
            );
        }


        closeDeleteCredentialModal();


        await loadCredentials();


        addVaultNotification(
            "Credential Deleted",
            credentialName +
            " credential was deleted.",
            "delete"
        );


        VaultXToast.success(
            "Credential deleted successfully!"
        );


    } catch (error) {

        console.error(
            "Delete credential error:",
            error
        );


        VaultXToast.error(
            "Unable to delete credential."
        );
    }
}


// ======================================
// CONFIRM DELETE CREDENTIAL
// ======================================

if (confirmDeleteCredentialButton) {

    confirmDeleteCredentialButton.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            await deleteSelectedCredential();
        }
    );
}
// ======================================
// CLOSE DELETE MODAL OUTSIDE CLICK
// ======================================

if (deleteCredentialModal) {

    deleteCredentialModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                deleteCredentialModal
            ) {

                closeDeleteCredentialModal();
            }
        }
    );
}

// ======================================
// CLOSE EDIT CREDENTIAL MODAL
// ======================================

function closeEditCredentialModalBox() {

    if (!editCredentialModal) {
        return;
    }

    editCredentialModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "";

    if (editCredentialForm) {
        editCredentialForm.reset();
    }

    selectedEditCredentialCard =
        null;
}


// ======================================
// CLOSE EDIT BUTTON
// ======================================

if (closeEditCredentialModal) {

    closeEditCredentialModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeEditCredentialModalBox();
        }
    );
}


// ======================================
// CANCEL EDIT BUTTON
// ======================================

if (cancelEditCredentialButton) {

    cancelEditCredentialButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeEditCredentialModalBox();
        }
    );
}


// ======================================
// UPDATE CREDENTIAL - BACKEND API
// ======================================

if (editCredentialForm) {

    editCredentialForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            if (!selectedEditCredentialCard) {

                VaultXToast.error(
                    "No credential selected."
                );

                return;
            }


            const credentialId =
                selectedEditCredentialCard.dataset.id;


            if (!credentialId) {

                VaultXToast.error(
                    "Credential ID not found."
                );

                return;
            }


            var website =
                editWebsiteName.value.trim();

            var category =
                editCredentialCategory.value.trim();

            var username =
                editCredentialUsername.value.trim();

            var password =
                editCredentialPassword.value.trim();


            if (
                website === "" ||
                category === "" ||
                username === "" ||
                password === ""
            ) {

                VaultXToast.warning(
                    "Please fill all required fields."
                );

                return;
            }


            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/PasswordVault/${credentialId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "Authorization":
                                `Bearer ${token}`
                        },

                        body: JSON.stringify({
                            websiteName: website,
                            websiteUrl: "",
                            username: username,
                            password: password,
                            notes: "",
                            category: category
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

                    const errorText =
                        await response.text();

                    console.error(
                        "Credential update failed:",
                        errorText
                    );

                    throw new Error(
                        "Failed to update credential."
                    );
                }


                closeEditCredentialModalBox();


                await loadCredentials();


                addVaultNotification(
                    "Credential Updated",
                    website +
                    " credential was updated successfully.",
                    "credential"
                );


                VaultXToast.success(
                    "Credential updated successfully!"
                );


            } catch (error) {

                console.error(
                    "Update credential error:",
                    error
                );


                VaultXToast.error(
                    "Unable to update credential."
                );
            }
        }
    );
}
// ======================================
// CLOSE EDIT MODAL OUTSIDE CLICK
// ======================================

if (editCredentialModal) {

    editCredentialModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                editCredentialModal
            ) {

                closeEditCredentialModalBox();
            }
        }
    );
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        loadCredentials();
    }
);

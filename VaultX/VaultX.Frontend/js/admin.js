// ======================================
// API CONFIG
// ======================================

const ADMIN_API =
    "https://localhost:7241/api/admin/users";

const token =
    localStorage.getItem("vaultxToken");


// ======================================
// ELEMENTS
// ======================================

const adminSearch =
    document.getElementById("adminSearch");

const userStatusFilter =
    document.getElementById("userStatusFilter");

const userTableBody =
    document.getElementById("userTableBody");

const emptyUserMessage =
    document.getElementById("emptyUserMessage");

const totalUsers =
    document.getElementById("totalUsers");

const totalDocuments =
    document.getElementById("totalDocuments");

const activeUsers =
    document.getElementById("activeUsers");

const activeUsersPercent =
    document.getElementById("activeUsersPercent");

const adminName =
    document.getElementById("adminName");
const adminAvatar =
    document.getElementById("adminAvatar");



// ======================================
// AUTH CHECK
// ======================================

if (!token) {
    window.location.href = "login.html";
}


// ======================================
// LOAD USERS
// ======================================

async function loadUsers() {

    try {

        const response =
            await fetch(
                ADMIN_API,
                {
                    headers: {
                        Authorization:
                            "Bearer " + token
                    }
                }
            );

        if (response.status === 401 ||
            response.status === 403) {

            alert(
                "You are not authorized to access the admin area."
            );

            window.location.href =
                "dashboard.html";

            return;
        }

        if (!response.ok) {

            throw new Error(
                "Unable to load users."
            );
        }

        const users =
            await response.json();

        renderUsers(users);

    } catch (error) {

        console.error(
            "Admin users load error:",
            error
        );

        alert(
            "Unable to load users from server."
        );
    }
}


// ======================================
// RENDER USERS
// ======================================

function renderUsers(users) {

    userTableBody.innerHTML = "";

    users.forEach(function (user) {

        const fullName =
            (
                (user.firstName || "") +
                " " +
                (user.lastName || "")
            ).trim();

        const row =
            document.createElement("tr");

        row.className = "user-row";

        row.dataset.id =
            user.id;

        row.dataset.name =
            fullName.toLowerCase();

        row.dataset.status =
            user.isActive
                ? "active"
                : "blocked";

        const initials =
            getInitials(fullName);

        const joinedDate =
            new Date(
                user.createdAt
            ).toLocaleDateString();

        row.innerHTML = `
            <td>
                <div class="admin-user-cell">
                    <div class="table-user-avatar">
                        ${initials}
                    </div>

                    <div>
                        <strong>${fullName}</strong>
                        <span>${user.email}</span>
                    </div>
                </div>
            </td>

            <td>
                ${user.role}
            </td>

<td>
    ${user.documentCount ?? 0}
</td>

            <td>
                ${joinedDate}
            </td>

            <td>
                <span class="user-status
                ${
                    user.isActive
                        ? "active-user-status"
                        : "blocked-user-status"
                }">
                    ${
                        user.isActive
                            ? "Active"
                            : "Blocked"
                    }
                </span>
            </td>

            <td>
                <div class="admin-actions">

                    <button
                        type="button"
                        class="admin-action-button view-user-button"
                        title="View">
                        <i class="fa-regular fa-eye"></i>
                    </button>

                    <button
                        type="button"
                        class="admin-action-button block-user-button"
                        title="${
                            user.isActive
                                ? "Block"
                                : "Unblock"
                        }">

                        <i class="fa-solid
                        ${
                            user.isActive
                                ? "fa-ban"
                                : "fa-unlock"
                        }">
                        </i>

                    </button>

                </div>
            </td>
        `;

        userTableBody.appendChild(
            row
        );
     
    });

    // Calculate total documents from all users
    let documentTotal = 0;

    users.forEach(function (user) {
        documentTotal += user.documentCount || 0;
    });

    if (totalDocuments) {
        totalDocuments.innerText = documentTotal;
    }

    updateUserCount();

    filterUsers();
}


// ======================================
// USER COUNT
// ======================================

function updateUserCount() {

    const rows =
        document.querySelectorAll(".user-row");

    if (totalUsers) {
        totalUsers.innerText = rows.length;
    }

    let activeCount = 0;

    rows.forEach(function (row) {
        if (row.dataset.status === "active") {
            activeCount++;
        }
    });

    if (activeUsers) {
        activeUsers.innerText = activeCount;
    }
    if (activeUsersPercent) {
    const percentage =
        rows.length === 0
            ? 0
            : Math.round(
                (activeCount / rows.length) * 100
            );

    activeUsersPercent.innerText =
        percentage + "% active";
}
}


// ======================================
// SEARCH / FILTER
// ======================================

function filterUsers() {

    const searchValue =
        adminSearch
            ? adminSearch.value
                .trim()
                .toLowerCase()
            : "";

    const selectedStatus =
        userStatusFilter
            ? userStatusFilter.value
            : "all";

    const userRows =
        document.querySelectorAll(
            ".user-row"
        );

    let visibleUsers = 0;

    userRows.forEach(
        function (row) {

            const name =
                row.dataset.name || "";

            const status =
                row.dataset.status || "";

            const emailElement =
                row.querySelector(
                    ".admin-user-cell span"
                );

            const email =
                emailElement
                    ? emailElement
                        .innerText
                        .toLowerCase()
                    : "";

            const matchesSearch =
                name.includes(
                    searchValue
                ) ||
                email.includes(
                    searchValue
                );

            const matchesStatus =
                selectedStatus === "all" ||
                status ===
                    selectedStatus;

            const visible =
                matchesSearch &&
                matchesStatus;

            row.style.display =
                visible
                    ? "table-row"
                    : "none";

            if (visible) {
                visibleUsers++;
            }
        }
    );

    if (emptyUserMessage) {

        emptyUserMessage.style.display =
            visibleUsers === 0
                ? "block"
                : "none";
    }
}


// ======================================
// VIEW / BLOCK USER
// ======================================

document.addEventListener(
    "click",
    async function (event) {

        const button =
            event.target.closest(
                ".admin-action-button"
            );

        if (!button) {
            return;
        }

        const row =
            button.closest(
                ".user-row"
            );

        if (!row) {
            return;
        }

        const userId =
            row.dataset.id;

        const nameElement =
            row.querySelector(
                ".admin-user-cell strong"
            );

        const emailElement =
            row.querySelector(
                ".admin-user-cell span"
            );

        const userName =
            nameElement
                ? nameElement.innerText
                : "";

        const userEmail =
            emailElement
                ? emailElement.innerText
                : "";


        // VIEW USER

        if (
            button.classList.contains(
                "view-user-button"
            )
        ) {

            alert(
                "User Name: " +
                userName +
                "\nEmail: " +
                userEmail +
                "\nStatus: " +
                row.dataset.status
            );

            return;
        }


        // BLOCK / UNBLOCK

        if (
            button.classList.contains(
                "block-user-button"
            )
        ) {

            const currentlyActive =
                row.dataset.status ===
                "active";

            const newActiveStatus =
                !currentlyActive;

            const confirmed =
                confirm(
                    newActiveStatus
                        ? "Activate " +
                          userName +
                          "?"
                        : "Deactivate " +
                          userName +
                          "?"
                );

            if (!confirmed) {
                return;
            }

            try {

                const response =
                    await fetch(
                        `${ADMIN_API}/${userId}/status`,
                        {
                            method: "PATCH",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    "Bearer " +
                                    token
                            },

                            body:
                                JSON.stringify({
                                    isActive:
                                        newActiveStatus
                                })
                        }
                    );

                if (!response.ok) {

                    throw new Error(
                        "Unable to update user status."
                    );
                }

                await loadUsers();

                alert(
                    newActiveStatus
                        ? "User activated successfully."
                        : "User deactivated successfully."
                );

            } catch (error) {

                console.error(
                    "Status update error:",
                    error
                );

                alert(
                    "Unable to update user status."
                );
            }
        }
    }
);


// ======================================
// SEARCH EVENTS
// ======================================

if (adminSearch) {

    adminSearch.addEventListener(
        "input",
        filterUsers
    );
}

if (userStatusFilter) {

    userStatusFilter.addEventListener(
        "change",
        filterUsers
    );
}



// ======================================
// INITIALS
// ======================================

function getInitials(name) {

    const parts =
        name
            .trim()
            .split(/\s+/);

    let initials = "";

    parts.forEach(
        function (part) {

            if (part.length > 0) {
                initials +=
                    part
                        .charAt(0)
                        .toUpperCase();
            }
        }
    );

    return initials
        .substring(0, 2) ||
        "U";
}

function loadAdminIdentity() {

    const savedUser =
        localStorage.getItem(
            "vaultxCurrentUser"
        );

    if (!savedUser) {
        return;
    }

    try {

        const user =
            JSON.parse(savedUser);

        if (adminName) {
            adminName.innerText =
                user.name || "Administrator";
        }

        if (adminAvatar) {
            adminAvatar.innerText =
                user.initials || "AD";
        }

    } catch (error) {

        console.error(
            "Unable to load admin identity:",
            error
        );
    }
}
// ======================================
// PAGE LOAD
// ======================================
loadAdminIdentity();
loadUsers();
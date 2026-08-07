// ======================================
// GET ELEMENTS
// ======================================

var adminSearch =
    document.getElementById("adminSearch");

var userStatusFilter =
    document.getElementById("userStatusFilter");

var userTableBody =
    document.getElementById("userTableBody");

var emptyUserMessage =
    document.getElementById("emptyUserMessage");

var totalUsers =
    document.getElementById("totalUsers");

var addUserButton =
    document.getElementById("addUserButton");

var activityPeriod =
    document.getElementById("activityPeriod");


// ======================================
// UPDATE USER COUNT
// ======================================

function updateUserCount() {

    var userRows =
        document.querySelectorAll(".user-row");

    if (totalUsers) {
        totalUsers.innerText = userRows.length;
    }

}


// ======================================
// SEARCH AND FILTER USERS
// ======================================

function filterUsers() {

    var searchValue =
        adminSearch.value.toLowerCase();

    var selectedStatus =
        userStatusFilter.value;

    var userRows =
        document.querySelectorAll(".user-row");

    var visibleUsers = 0;

    userRows.forEach(function (row) {

        var userName =
            row.getAttribute("data-name").toLowerCase();

        var userStatus =
            row.getAttribute("data-status");

        var matchesSearch =
            userName.includes(searchValue);

        var matchesStatus =
            selectedStatus === "all" ||
            userStatus === selectedStatus;

        if (matchesSearch && matchesStatus) {

            row.style.display = "table-row";

            visibleUsers++;

        } else {

            row.style.display = "none";

        }

    });


    if (visibleUsers === 0) {

        emptyUserMessage.style.display = "block";

    } else {

        emptyUserMessage.style.display = "none";

    }

}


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
// VIEW USER
// ======================================

document.addEventListener("click", function (event) {

    var actionButton =
        event.target.closest(".admin-action-button");

    if (!actionButton) {
        return;
    }

    var userRow =
        actionButton.closest(".user-row");

    if (!userRow) {
        return;
    }

    var userNameElement =
        userRow.querySelector(
            ".admin-user-cell strong"
        );

    var userEmailElement =
        userRow.querySelector(
            ".admin-user-cell span"
        );

    var userName =
        userNameElement.innerText;

    var userEmail =
        userEmailElement.innerText;


    // ======================================
    // VIEW USER DETAILS
    // ======================================

    if (
        actionButton.classList.contains(
            "view-user-button"
        )
    ) {

        var userStatus =
            userRow.getAttribute("data-status");

        alert(
            "User Name: " + userName +
            "\nEmail: " + userEmail +
            "\nStatus: " + userStatus
        );

    }


    // ======================================
    // BLOCK OR UNBLOCK USER
    // ======================================

    if (
        actionButton.classList.contains(
            "block-user-button"
        )
    ) {

        var currentStatus =
            userRow.getAttribute("data-status");

        var statusBadge =
            userRow.querySelector(".user-status");

        var buttonIcon =
            actionButton.querySelector("i");


        // Block user

        if (currentStatus === "active") {

            var confirmBlock =
                confirm(
                    "Are you sure you want to block " +
                    userName +
                    "?"
                );

            if (!confirmBlock) {
                return;
            }

            userRow.setAttribute(
                "data-status",
                "blocked"
            );

            statusBadge.innerText =
                "Blocked";

            statusBadge.classList.remove(
                "active-user-status"
            );

            statusBadge.classList.add(
                "blocked-user-status"
            );

            buttonIcon.classList.remove(
                "fa-ban"
            );

            buttonIcon.classList.add(
                "fa-unlock"
            );

            actionButton.title =
                "Unblock";

            alert(
                userName +
                " has been blocked."
            );

        }

        // Unblock user

        else {

            var confirmUnblock =
                confirm(
                    "Are you sure you want to unblock " +
                    userName +
                    "?"
                );

            if (!confirmUnblock) {
                return;
            }

            userRow.setAttribute(
                "data-status",
                "active"
            );

            statusBadge.innerText =
                "Active";

            statusBadge.classList.remove(
                "blocked-user-status"
            );

            statusBadge.classList.add(
                "active-user-status"
            );

            buttonIcon.classList.remove(
                "fa-unlock"
            );

            buttonIcon.classList.add(
                "fa-ban"
            );

            actionButton.title =
                "Block";

            alert(
                userName +
                " has been unblocked."
            );

        }

        filterUsers();

    }


    // ======================================
    // DELETE USER
    // ======================================

    if (
        actionButton.classList.contains(
            "delete-user-button"
        )
    ) {

        var confirmDelete =
            confirm(
                "Are you sure you want to delete " +
                userName +
                "?"
            );

        if (!confirmDelete) {
            return;
        }

        userRow.remove();

        updateUserCount();

        filterUsers();

        alert(
            userName +
            " has been deleted."
        );

    }

});


// ======================================
// ADD USER - FRONTEND DEMO
// ======================================

if (addUserButton) {

    addUserButton.addEventListener(
        "click",
        function () {

            var newUserName =
                prompt("Enter user name:");

            if (
                newUserName === null ||
                newUserName.trim() === ""
            ) {
                return;
            }

            var newUserEmail =
                prompt("Enter user email:");

            if (
                newUserEmail === null ||
                newUserEmail.trim() === ""
            ) {
                return;
            }

            var initials =
                getInitials(newUserName);

            var newRow =
                document.createElement("tr");

            newRow.className =
                "user-row";

            newRow.setAttribute(
                "data-name",
                newUserName
            );

            newRow.setAttribute(
                "data-status",
                "active"
            );

            newRow.innerHTML = `
                <td>
                    <div class="admin-user-cell">

                        <div class="table-user-avatar">
                            ${initials}
                        </div>

                        <div>
                            <strong>${newUserName}</strong>
                            <span>${newUserEmail}</span>
                        </div>

                    </div>
                </td>

                <td>
                    Standard User
                </td>

                <td>
                    0
                </td>

                <td>
                    ${getCurrentDate()}
                </td>

                <td>
                    <span class="user-status active-user-status">
                        Active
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
                            title="Block">

                            <i class="fa-solid fa-ban"></i>

                        </button>

                        <button
                            type="button"
                            class="admin-action-button delete-user-button"
                            title="Delete">

                            <i class="fa-regular fa-trash-can"></i>

                        </button>

                    </div>
                </td>
            `;

            userTableBody.prepend(newRow);

            updateUserCount();

            filterUsers();

            alert(
                "User added successfully!"
            );

        }
    );

}


// ======================================
// GET INITIALS
// ======================================

function getInitials(name) {

    var words =
        name.trim().split(" ");

    var initials = "";

    words.forEach(function (word) {

        if (word.length > 0) {

            initials +=
                word.charAt(0).toUpperCase();

        }

    });

    return initials.substring(0, 2);

}


// ======================================
// GET CURRENT DATE
// ======================================

function getCurrentDate() {

    var today = new Date();

    var day = today.getDate();

    var months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];

    var month =
        months[today.getMonth()];

    var year =
        today.getFullYear();

    return day + " " + month + " " + year;

}


// ======================================
// ACTIVITY PERIOD DEMO
// ======================================

if (activityPeriod) {

    activityPeriod.addEventListener(
        "change",
        function () {

            alert(
                "Activity period changed to " +
                activityPeriod.options[
                    activityPeriod.selectedIndex
                ].text
            );

        }
    );

}


// ======================================
// PAGE LOAD
// ======================================

updateUserCount();
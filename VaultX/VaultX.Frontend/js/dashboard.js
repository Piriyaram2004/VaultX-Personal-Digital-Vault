// ===============================================
// VaultX - Common Dashboard JavaScript
// dashboard.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    const SETTINGS_KEY =
        "vaultxSettings";

    const CURRENT_USER_KEY =
        "vaultxCurrentUser";

    const LOGGED_IN_USER_KEY =
        "vaultxLoggedInUser";

    const DASHBOARD_STATS_KEY =
        "vaultxDashboardStats";


    // ===============================================
    // DEFAULT DASHBOARD STATISTICS
    // ===============================================

    const defaultDashboardStats = {
        folders: 6,
        documents: 6,
        credentials: 6,
        storageBytes: 0
    };


    // ===============================================
    // GET CURRENT LOGGED-IN USER
    // ===============================================

    function getCurrentUser() {

        const sessionUser =
            sessionStorage.getItem(
                LOGGED_IN_USER_KEY
            );

        const localUser =
            localStorage.getItem(
                CURRENT_USER_KEY
            );

        const savedUser =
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


    // ===============================================
    // CREATE USER INITIALS
    // ===============================================

    function createInitials(name) {

        const words =
            String(name || "")
                .trim()
                .split(/\s+/);

        let initials = "";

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


    // ===============================================
    // GET FIRST NAME
    // ===============================================

    function getFirstName(name) {

        const cleanName =
            String(name || "")
                .trim();

        if (cleanName === "") {
            return "User";
        }

        return cleanName
            .split(/\s+/)[0];
    }


    // ===============================================
    // LOAD USER INTO TOPBAR
    // ===============================================

async function loadCurrentUserDetails() {

    const currentUser = getCurrentUser();

    if (!currentUser) {
        console.warn("No logged-in user found.");
        return;
    }

    const topUserName =
        document.getElementById("topUserName");

    const topUserAvatar =
        document.getElementById("topUserAvatar");

    const topUserRole =
        document.getElementById("topUserRole");

    const welcomeMessage =
        document.getElementById("welcomeMessage");

    // Start with locally stored information
    let userName =
        currentUser.name || "User";

    let profileImage =
        currentUser.profileImage || null;

    try {

const token =
    localStorage.getItem("vaultxToken");
        if (token) {

            const response = await fetch(
                "https://localhost:7241/api/Profile",
                {
                    method: "GET",
                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );

            if (response.ok) {

                const profile =
                    await response.json();

                userName =
                    profile.fullName ||
                    userName;

                profileImage =
                    profile.profileImageUrl ||
                    profile.profileImage ||
                    profileImage;
            }
        }

    } catch (error) {

        console.error(
            "Unable to load profile from API:",
            error
        );
    }

    if (topUserName) {
        topUserName.textContent =
            userName;
    }

    if (topUserRole) {
        topUserRole.textContent =
            "User";
    }

    if (topUserAvatar) {

        if (profileImage) {

            let imageUrl =
                profileImage;

            if (
                !profileImage.startsWith("http") &&
                !profileImage.startsWith("data:")
            ) {
                imageUrl =
                    "https://localhost:7241" +
                    profileImage;
            }

            topUserAvatar.innerHTML = `
                <img
                    src="${imageUrl}"
                    alt="${userName}"
                    style="
                        width:100%;
                        height:100%;
                        object-fit:cover;
                        border-radius:50%;
                        display:block;
                    ">
            `;

            topUserAvatar.style.overflow =
                "hidden";

        } else {

            topUserAvatar.textContent =
                createInitials(userName);
        }
    }

    if (welcomeMessage) {

        welcomeMessage.textContent =
            "Welcome back, " +
            getFirstName(userName) +
            "! 👋";
    }
}


    loadCurrentUserDetails();


    // ===============================================
    // GET DASHBOARD STATISTICS
    // ===============================================

    function getDashboardStats() {

        const savedStats =
            localStorage.getItem(
                DASHBOARD_STATS_KEY
            );

        if (!savedStats) {

            saveDashboardStats(
                defaultDashboardStats
            );

            return {
                ...defaultDashboardStats
            };
        }

        try {

            const parsedStats =
                JSON.parse(savedStats);

            return {
                ...defaultDashboardStats,
                ...parsedStats
            };

        } catch (error) {

            console.error(
                "Unable to load dashboard statistics:",
                error
            );

            return {
                ...defaultDashboardStats
            };
        }
    }


    // ===============================================
    // SAVE DASHBOARD STATISTICS
    // ===============================================

    function saveDashboardStats(stats) {

        localStorage.setItem(
            DASHBOARD_STATS_KEY,
            JSON.stringify(stats)
        );
    }


    // ===============================================
    // FORMAT STORAGE SIZE
    // ===============================================

    function formatStorageSize(bytes) {

        const size =
            Number(bytes);

        if (
            Number.isNaN(size) ||
            size <= 0
        ) {
            return "0 MB";
        }

        const kilobyte =
            1024;

        const megabyte =
            kilobyte * 1024;

        const gigabyte =
            megabyte * 1024;


        if (size >= gigabyte) {

            return (
                size / gigabyte
            ).toFixed(1) + " GB";
        }


        if (size >= megabyte) {

            return (
                size / megabyte
            ).toFixed(1) + " MB";
        }


        if (size >= kilobyte) {

            return (
                size / kilobyte
            ).toFixed(1) + " KB";
        }


        return size + " Bytes";
    }


    // ===============================================
    // FIND DASHBOARD STAT ELEMENT
    // ===============================================

    function findStatValueByLabel(labelText) {

        const statCards =
            document.querySelectorAll(
                ".stat-card"
            );

        let result =
            null;

        statCards.forEach(
            function (card) {

                const label =
                    card.querySelector("p");

                const value =
                    card.querySelector("h2");

                if (
                    label &&
                    value &&
                    label.textContent
                        .trim()
                        .toLowerCase() ===
                    labelText.toLowerCase()
                ) {
                    result =
                        value;
                }
            }
        );

        return result;
    }


    // ===============================================
    // RENDER DASHBOARD STATISTICS
    // ===============================================

    function renderDashboardStats() {

        const stats =
            getDashboardStats();

        const folderCountElement =
            document.getElementById(
                "dashboardFolderCount"
            ) ||
            findStatValueByLabel(
                "Total Folders"
            );

        const documentCountElement =
            document.getElementById(
                "dashboardDocumentCount"
            ) ||
            findStatValueByLabel(
                "Total Documents"
            );

        const credentialCountElement =
            document.getElementById(
                "dashboardCredentialCount"
            ) ||
            findStatValueByLabel(
                "Saved Credentials"
            );

        const storageUsedElement =
            document.getElementById(
                "dashboardStorageUsed"
            ) ||
            findStatValueByLabel(
                "Storage Used"
            );


        if (folderCountElement) {

            folderCountElement.textContent =
                Math.max(
                    0,
                    Number(stats.folders) || 0
                );
        }


        if (documentCountElement) {

            documentCountElement.textContent =
                Math.max(
                    0,
                    Number(stats.documents) || 0
                );
        }


        if (credentialCountElement) {

            credentialCountElement.textContent =
                Math.max(
                    0,
                    Number(stats.credentials) || 0
                );
        }


        if (storageUsedElement) {

            storageUsedElement.textContent =
                formatStorageSize(
                    stats.storageBytes
                );
        }
    }


    // ===============================================
    // UPDATE ONE DASHBOARD STAT
    // ===============================================

    function updateDashboardStat(
        statName,
        amount
    ) {

        const allowedStats = [
            "folders",
            "documents",
            "credentials",
            "storageBytes"
        ];

        if (
            !allowedStats.includes(
                statName
            )
        ) {
            return;
        }

        const stats =
            getDashboardStats();

        const currentValue =
            Number(
                stats[statName]
            ) || 0;

        const changeAmount =
            Number(amount) || 0;

        stats[statName] =
            Math.max(
                0,
                currentValue +
                changeAmount
            );

        saveDashboardStats(
            stats
        );

        renderDashboardStats();
    }


    // ===============================================
    // SET DASHBOARD STAT
    // ===============================================

    function setDashboardStat(
        statName,
        value
    ) {

        const allowedStats = [
            "folders",
            "documents",
            "credentials",
            "storageBytes"
        ];

        if (
            !allowedStats.includes(
                statName
            )
        ) {
            return;
        }

        const stats =
            getDashboardStats();

        stats[statName] =
            Math.max(
                0,
                Number(value) || 0
            );

        saveDashboardStats(
            stats
        );

        renderDashboardStats();
    }


    // ===============================================
    // GLOBAL DASHBOARD STATISTICS API
    // ===============================================

    window.VaultXDashboardStats = {

        get:
            getDashboardStats,

        render:
            renderDashboardStats,

        increment:
            function (
                statName,
                amount = 1
            ) {

                updateDashboardStat(
                    statName,
                    Math.abs(
                        Number(amount) || 1
                    )
                );
            },

        decrement:
            function (
                statName,
                amount = 1
            ) {

                updateDashboardStat(
                    statName,
                    -Math.abs(
                        Number(amount) || 1
                    )
                );
            },

        set:
            setDashboardStat,

        addStorage:
            function (bytes) {

                updateDashboardStat(
                    "storageBytes",
                    Number(bytes) || 0
                );
            },

        removeStorage:
            function (bytes) {

                updateDashboardStat(
                    "storageBytes",
                    -Math.abs(
                        Number(bytes) || 0
                    )
                );
            }
    };


    renderDashboardStats();


    // ===============================================
    // APPLY SAVED DARK THEME
    // ===============================================

    function applySavedTheme() {

        const savedSettingsData =
            localStorage.getItem(
                SETTINGS_KEY
            );

        if (!savedSettingsData) {

            document.body.classList.remove(
                "dark-mode"
            );

            return;
        }

        try {

            const savedSettings =
                JSON.parse(
                    savedSettingsData
                );

            document.body.classList.toggle(
                "dark-mode",
                savedSettings.darkMode === true
            );

        } catch (error) {

            console.error(
                "Unable to apply saved theme:",
                error
            );

            document.body.classList.remove(
                "dark-mode"
            );
        }
    }


    applySavedTheme();


    // ===============================================
    // MOBILE SIDEBAR
    // ===============================================

    const menuButton =
        document.getElementById(
            "menuButton"
        );

    const sidebar =
        document.querySelector(
            ".sidebar"
        );

    const menuLinks =
        document.querySelectorAll(
            ".menu-link"
        );


    if (
        menuButton &&
        sidebar
    ) {

        menuButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                sidebar.classList.toggle(
                    "show-sidebar"
                );
            }
        );
    }


    menuLinks.forEach(
        function (menuLink) {

            menuLink.addEventListener(
                "click",
                function () {

                    if (
                        window.innerWidth <= 800 &&
                        sidebar
                    ) {

                        sidebar.classList.remove(
                            "show-sidebar"
                        );
                    }
                }
            );
        }
    );


    document.addEventListener(
        "click",
        function (event) {

            if (
                window.innerWidth <= 800 &&
                sidebar &&
                sidebar.classList.contains(
                    "show-sidebar"
                )
            ) {

                const clickedInsideSidebar =
                    sidebar.contains(
                        event.target
                    );

                const clickedMenuButton =
                    menuButton &&
                    menuButton.contains(
                        event.target
                    );

                if (
                    !clickedInsideSidebar &&
                    !clickedMenuButton
                ) {

                    sidebar.classList.remove(
                        "show-sidebar"
                    );
                }
            }
        }
    );


    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 800 &&
                sidebar
            ) {

                sidebar.classList.remove(
                    "show-sidebar"
                );
            }
        }
    );


    // ===============================================
    // DASHBOARD SEARCH
    // ===============================================

    const dashboardSearch =
        document.getElementById(
            "dashboardSearch"
        );


    function applyDashboardSearch() {

        if (!dashboardSearch) {
            return;
        }

        const searchValue =
            dashboardSearch.value
                .trim()
                .toLowerCase();

        const searchableItems =
            document.querySelectorAll(
                ".stat-card, .activity-item, .quick-action"
            );

        searchableItems.forEach(
            function (item) {

                const itemText =
                    item.textContent
                        .trim()
                        .toLowerCase();

                item.style.display =
                    searchValue === "" ||
                    itemText.includes(
                        searchValue
                    )
                        ? ""
                        : "none";
            }
        );
    }


    if (dashboardSearch) {

        dashboardSearch.addEventListener(
            "input",
            applyDashboardSearch
        );
    }


    // ===============================================
    // RECENT ACTIVITY BUTTONS
    // ===============================================

    document.addEventListener(
        "click",
        function (event) {

            const moreButton =
                event.target.closest(
                    ".more-button"
                );

            if (!moreButton) {
                return;
            }

            const activityItem =
                moreButton.closest(
                    ".activity-item"
                );

            if (!activityItem) {
                return;
            }

            const fileNameElement =
                activityItem.querySelector(
                    ".activity-details strong"
                );

            const fileName =
                fileNameElement
                    ? fileNameElement
                        .textContent
                        .trim()
                    : "This item";

            alert(
                fileName +
                " options coming soon."
            );
        }
    );


    // ===============================================
    // QUICK ACTIONS
    // ===============================================

    const quickActionLinks =
        document.querySelectorAll(
            ".quick-action"
        );

    quickActionLinks.forEach(
        function (quickAction) {

            quickAction.addEventListener(
                "click",
                function () {

                    if (
                        window.innerWidth <= 800 &&
                        sidebar
                    ) {

                        sidebar.classList.remove(
                            "show-sidebar"
                        );
                    }
                }
            );
        }
    );


    // ===============================================
    // SYNC STATS BETWEEN OPEN TABS
    // ===============================================

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key ===
                DASHBOARD_STATS_KEY
            ) {

                renderDashboardStats();
            }
        }
    );


    // ===============================================
    // LOGOUT
    // ===============================================

    const logoutLink =
        document.querySelector(
            ".logout-link"
        );

    if (logoutLink) {

        logoutLink.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                sessionStorage.removeItem(
                    LOGGED_IN_USER_KEY
                );

                localStorage.removeItem(
                    CURRENT_USER_KEY
                );

                window.location.href =
                    "login.html";
            }
        );
    }
    // ===============================================
// GLOBAL AUTO LOGOUT
// ===============================================

(function () {

    const SETTINGS_KEY =
        "vaultxSettings";

    let logoutTimer = null;

    function getAutoLogoutMinutes() {

        try {

            const savedSettings =
                JSON.parse(
                    localStorage.getItem(
                        SETTINGS_KEY
                    ) || "{}"
                );

            const minutes =
                Number(
                    savedSettings.autoLogout || 15
                );

            if (
                Number.isNaN(minutes) ||
                minutes <= 0
            ) {
                return 15;
            }

            return minutes;

        } catch (error) {

            console.error(
                "Unable to read auto logout setting:",
                error
            );

            return 15;
        }
    }


    function logoutUser() {

        // Remove authentication token
        localStorage.removeItem(
            "vaultxToken"
        );

        // Remove current-user data
        localStorage.removeItem(
            "vaultxCurrentUser"
        );

        sessionStorage.removeItem(
            "vaultxLoggedInUser"
        );

        // Redirect to login
        window.location.href =
            "login.html";
    }


    function startAutoLogoutTimer() {

        clearTimeout(
            logoutTimer
        );

        const minutes =
            getAutoLogoutMinutes();

        logoutTimer =
            setTimeout(
                logoutUser,
                minutes * 60 * 1000
            );
    }


    function resetAutoLogoutTimer() {

        startAutoLogoutTimer();
    }


    const activityEvents = [
        "mousedown",
        "keydown",
        "scroll",
        "touchstart"
    ];


    activityEvents.forEach(
        function (eventName) {

            document.addEventListener(
                eventName,
                resetAutoLogoutTimer,
                { passive: true }
            );
        }
    );


    // Allow settings.js to restart timer
    window.VaultXSessionTimer = {

        restart:
            startAutoLogoutTimer

    };


    startAutoLogoutTimer();

})();

});
// ===============================================
// VaultX - Common Dashboard JavaScript
// dashboard.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    const SETTINGS_KEY = "vaultxSettings";


    // ===============================================
    // Apply Saved Dark Theme
    // ===============================================

    function applySavedTheme() {

        const savedSettingsData =
            localStorage.getItem(SETTINGS_KEY);

        if (!savedSettingsData) {
            document.body.classList.remove("dark-mode");
            return;
        }

        try {

            const savedSettings =
                JSON.parse(savedSettingsData);

            document.body.classList.toggle(
                "dark-mode",
                savedSettings.darkMode === true
            );

        } catch (error) {

            console.error(
                "Unable to apply saved theme:",
                error
            );

            document.body.classList.remove("dark-mode");
        }
    }

    applySavedTheme();


    // ===============================================
    // Mobile Sidebar
    // ===============================================

    const menuButton =
        document.getElementById("menuButton");

    const sidebar =
        document.querySelector(".sidebar");

    const menuLinks =
        document.querySelectorAll(".menu-link");


    if (menuButton && sidebar) {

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


    menuLinks.forEach(function (menuLink) {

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
    });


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
                    sidebar.contains(event.target);

                const clickedMenuButton =
                    menuButton &&
                    menuButton.contains(event.target);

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
    // Dashboard Search
    // ===============================================

    const dashboardSearch =
        document.getElementById(
            "dashboardSearch"
        );

    const searchableItems =
        document.querySelectorAll(
            ".stat-card, .activity-item, .quick-action"
        );


    function applyDashboardSearch() {

        if (!dashboardSearch) {
            return;
        }

        const searchValue =
            dashboardSearch.value
                .trim()
                .toLowerCase();

        searchableItems.forEach(
            function (item) {

                const itemText =
                    item.textContent
                        .trim()
                        .toLowerCase();

                item.style.display =
                    searchValue === "" ||
                    itemText.includes(searchValue)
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
    // Recent Activity Buttons
    // ===============================================

    const moreButtons =
        document.querySelectorAll(
            ".more-button"
        );

    moreButtons.forEach(
        function (moreButton) {

            moreButton.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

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
                            ? fileNameElement.textContent.trim()
                            : "This item";

                    alert(
                        fileName +
                        " options coming soon."
                    );
                }
            );
        }
    );


    // ===============================================
    // Quick Actions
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
    // Logout
    // ===============================================

    const logoutLink =
        document.querySelector(
            ".logout-link"
        );

    if (logoutLink) {

        logoutLink.addEventListener(
            "click",
            function () {

                sessionStorage.removeItem(
                    "vaultxLoggedInUser"
                );

                localStorage.removeItem(
                    "vaultxCurrentUser"
                );
            }
        );
    }

});
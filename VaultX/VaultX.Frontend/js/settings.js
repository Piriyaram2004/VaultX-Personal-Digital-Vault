// ===============================================
// VaultX - Settings JavaScript
// settings.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    const darkModeToggle =
        document.getElementById("darkModeToggle");

    const notificationToggle =
        document.getElementById("notificationToggle");

    const loginAlertToggle =
        document.getElementById("loginAlertToggle");

    const twoFactorToggle =
        document.getElementById("twoFactorToggle");

    const autoLogoutSelect =
        document.getElementById("autoLogout");

    const saveSettingsButton =
        document.getElementById("saveSettingsButton");

    const deleteAccountButton =
        document.getElementById("deleteAccountButton");


    const SETTINGS_KEY = "vaultxSettings";


    // ===============================================
    // Default Settings
    // ===============================================

    const defaultSettings = {
        darkMode: false,
        notifications: true,
        loginAlerts: true,
        twoFactor: false,
        autoLogout: "15"
    };


    // ===============================================
    // Get Saved Settings
    // ===============================================

    function getSavedSettings() {

        const savedSettings =
            localStorage.getItem(SETTINGS_KEY);

        if (!savedSettings) {
            return defaultSettings;
        }

        try {

            const parsedSettings =
                JSON.parse(savedSettings);

            return {
                ...defaultSettings,
                ...parsedSettings
            };

        } catch (error) {

            console.error(
                "Unable to load settings:",
                error
            );

            return defaultSettings;
        }
    }


    // ===============================================
    // Save Settings
    // ===============================================

    function saveSettings(settings) {

        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify(settings)
        );
    }


    // ===============================================
    // Apply Dark Mode
    // ===============================================

    function applyDarkMode(isEnabled) {

        if (isEnabled) {

            document.body.classList.add(
                "dark-mode"
            );

        } else {

            document.body.classList.remove(
                "dark-mode"
            );
        }
    }


    // ===============================================
    // Load Settings Into Form
    // ===============================================

    function loadSettings() {

        const settings =
            getSavedSettings();

        if (darkModeToggle) {
            darkModeToggle.checked =
                settings.darkMode;
        }

        if (notificationToggle) {
            notificationToggle.checked =
                settings.notifications;
        }

        if (loginAlertToggle) {
            loginAlertToggle.checked =
                settings.loginAlerts;
        }

        if (twoFactorToggle) {
            twoFactorToggle.checked =
                settings.twoFactor;
        }

        if (autoLogoutSelect) {
            autoLogoutSelect.value =
                settings.autoLogout;
        }

        applyDarkMode(
            settings.darkMode
        );
    }


    loadSettings();


    // ===============================================
    // Live Dark Mode Preview
    // ===============================================

    if (darkModeToggle) {

        darkModeToggle.addEventListener(
            "change",
            function () {

                applyDarkMode(
                    darkModeToggle.checked
                );
            }
        );
    }


    // ===============================================
    // Save Settings Button
    // ===============================================

    if (saveSettingsButton) {

        saveSettingsButton.addEventListener(
            "click",
            function () {

                const settings = {

                    darkMode:
                        darkModeToggle
                            ? darkModeToggle.checked
                            : false,

                    notifications:
                        notificationToggle
                            ? notificationToggle.checked
                            : true,

                    loginAlerts:
                        loginAlertToggle
                            ? loginAlertToggle.checked
                            : true,

                    twoFactor:
                        twoFactorToggle
                            ? twoFactorToggle.checked
                            : false,

                    autoLogout:
                        autoLogoutSelect
                            ? autoLogoutSelect.value
                            : "15"
                };


                saveSettings(
                    settings
                );


                const originalContent =
                    saveSettingsButton.innerHTML;


                saveSettingsButton.innerHTML = `

                    <i class="fa-solid fa-check"></i>

                    Settings Saved
                `;


                saveSettingsButton.disabled =
                    true;


                setTimeout(function () {

                    saveSettingsButton.innerHTML =
                        originalContent;

                    saveSettingsButton.disabled =
                        false;

                }, 1800);

            }
        );
    }


    // ===============================================
    // Delete Account
    // ===============================================

    if (deleteAccountButton) {

        deleteAccountButton.addEventListener(
            "click",
            function () {

                const firstConfirmation =
                    confirm(
                        "Are you sure you want to delete your account?"
                    );


                if (!firstConfirmation) {
                    return;
                }


                const secondConfirmation =
                    confirm(
                        "This action cannot be undone. Delete all account data?"
                    );


                if (!secondConfirmation) {
                    return;
                }


                // Remove VaultX stored data
                localStorage.removeItem(
                    SETTINGS_KEY
                );

                localStorage.removeItem(
                    "vaultxCreatedFolders"
                );

                localStorage.removeItem(
                    "vaultxCurrentUser"
                );

                localStorage.removeItem(
                    "vaultxDocuments"
                );

                localStorage.removeItem(
                    "vaultxCredentials"
                );

                sessionStorage.removeItem(
                    "vaultxLoggedInUser"
                );


                alert(
                    "Your account data has been deleted."
                );


                window.location.href =
                    "login.html";

            }
        );
    }


    // ===============================================
    // Auto Logout Demo
    // ===============================================

    let logoutTimer;


    function startAutoLogoutTimer() {

        clearTimeout(
            logoutTimer
        );


        const savedSettings =
            getSavedSettings();


        const minutes =
            Number(
                savedSettings.autoLogout
            );


        if (
            Number.isNaN(minutes) ||
            minutes <= 0
        ) {
            return;
        }


        logoutTimer = setTimeout(
            function () {

                sessionStorage.removeItem(
                    "vaultxLoggedInUser"
                );


                alert(
                    "You have been logged out due to inactivity."
                );


                window.location.href =
                    "login.html";

            },
            minutes * 60 * 1000
        );
    }


    function resetAutoLogoutTimer() {

        startAutoLogoutTimer();
    }


    const activityEvents = [
        "mousemove",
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


    startAutoLogoutTimer();

});
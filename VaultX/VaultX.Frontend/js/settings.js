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

        const deleteAccountModal =
    document.getElementById(
        "deleteAccountModal"
    );

const cancelDeleteAccountButton =
    document.getElementById(
        "cancelDeleteAccountButton"
    );

const confirmDeleteAccountButton =
    document.getElementById(
        "confirmDeleteAccountButton"
    );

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
    // Common Notification Function
    // ===============================================

    function addSettingsNotification(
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


    // ===============================================
    // Get Saved Settings
    // ===============================================

    function getSavedSettings() {

        const savedSettings =
            localStorage.getItem(SETTINGS_KEY);

        if (!savedSettings) {
            return { ...defaultSettings };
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

            return { ...defaultSettings };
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

        document.body.classList.toggle(
            "dark-mode",
            isEnabled
        );
    }


    // ===============================================
    // Load Settings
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
    // Dark Mode Toggle
    // ===============================================

    if (darkModeToggle) {

        darkModeToggle.addEventListener(
            "change",
            function () {

                const settings =
                    getSavedSettings();

                settings.darkMode =
                    darkModeToggle.checked;

                saveSettings(settings);

                applyDarkMode(
                    darkModeToggle.checked
                );

                addSettingsNotification(
                    darkModeToggle.checked
                        ? "Dark Mode Enabled"
                        : "Dark Mode Disabled",

                    darkModeToggle.checked
                        ? "Dark theme has been enabled."
                        : "Light theme has been enabled.",

                    "settings"
                );
            }
        );
    }


    // ===============================================
    // Notifications Toggle
    // ===============================================

    if (notificationToggle) {

        notificationToggle.addEventListener(
            "change",
            function () {

                const settings =
                    getSavedSettings();

                settings.notifications =
                    notificationToggle.checked;

                saveSettings(settings);

                addSettingsNotification(
                    notificationToggle.checked
                        ? "Notifications Enabled"
                        : "Notifications Disabled",

                    notificationToggle.checked
                        ? "Vault activity notifications are now enabled."
                        : "Vault activity notifications are now disabled.",

                    "settings"
                );
            }
        );
    }


    // ===============================================
    // Login Alerts Toggle
    // ===============================================

    if (loginAlertToggle) {

        loginAlertToggle.addEventListener(
            "change",
            function () {

                const settings =
                    getSavedSettings();

                settings.loginAlerts =
                    loginAlertToggle.checked;

                saveSettings(settings);

                addSettingsNotification(
                    loginAlertToggle.checked
                        ? "Login Alerts Enabled"
                        : "Login Alerts Disabled",

                    loginAlertToggle.checked
                        ? "You will receive alerts for new device logins."
                        : "New device login alerts have been disabled.",

                    "security"
                );
            }
        );
    }


    // ===============================================
    // Two-Factor Authentication Toggle
    // ===============================================

    if (twoFactorToggle) {

        twoFactorToggle.addEventListener(
            "change",
            function () {

                const settings =
                    getSavedSettings();

                settings.twoFactor =
                    twoFactorToggle.checked;

                saveSettings(settings);

                addSettingsNotification(
                    twoFactorToggle.checked
                        ? "Two-Factor Authentication Enabled"
                        : "Two-Factor Authentication Disabled",

                    twoFactorToggle.checked
                        ? "Extra account security has been enabled."
                        : "Two-factor authentication has been disabled.",

                    "security"
                );
            }
        );
    }


    // ===============================================
    // Auto Logout Change
    // ===============================================

    if (autoLogoutSelect) {

        autoLogoutSelect.addEventListener(
            "change",
            function () {

                const settings =
                    getSavedSettings();

                settings.autoLogout =
                    autoLogoutSelect.value;

                saveSettings(settings);

                addSettingsNotification(
                    "Auto Logout Updated",

                    "Auto logout time changed to " +
                    autoLogoutSelect.options[
                        autoLogoutSelect.selectedIndex
                    ].text +
                    ".",

                    "settings"
                );

                startAutoLogoutTimer();
            }
        );
    }


    // ===============================================
    // Save All Settings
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

                saveSettings(settings);

                applyDarkMode(
                    settings.darkMode
                );

                addSettingsNotification(
                    "Settings Saved",
                    "Your account settings were updated successfully.",
                    "settings"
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

            deleteAccountModal.classList.add(
                "active"
            );

        }
    );
}

// ===============================================
// Cancel Delete Account
// ===============================================

if (cancelDeleteAccountButton) {

    cancelDeleteAccountButton.addEventListener(
        "click",
        function () {

            deleteAccountModal.classList.remove(
                "active"
            );
        }
    );
}


// ===============================================
// Confirm Delete Account
// ===============================================

if (confirmDeleteAccountButton) {

    confirmDeleteAccountButton.addEventListener(
        "click",
        function () {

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

            localStorage.removeItem(
                "vaultxNotifications"
            );

            localStorage.removeItem(
                "vaultxRecentActivities"
            );

            localStorage.removeItem(
                "vaultxDashboardStats"
            );

            sessionStorage.removeItem(
                "vaultxLoggedInUser"
            );

            deleteAccountModal.classList.remove(
                "active"
            );

            VaultXToast.success(
                "Your account data has been deleted."
            );

            setTimeout(
                function () {

                    window.location.href =
                        "login.html";

                },
                1200
            );
        }
    );
}


    // ===============================================
    // Auto Logout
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

        VaultXToast.warning(
            "You have been logged out due to inactivity."
        );

        setTimeout(
            function () {

                window.location.href =
                    "login.html";

            },
            1200
        );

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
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

               if (window.VaultXSessionTimer) {
    window.VaultXSessionTimer.restart();
}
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
        async function () {

            const token =
                localStorage.getItem(
                    "vaultxToken"
                );

            if (!token) {

                VaultXToast.error(
                    "Authentication token not found."
                );

                return;
            }

            confirmDeleteAccountButton.disabled =
                true;

            try {

                const response =
                    await fetch(
                        "https://localhost:7241/api/Profile",
                        {
                            method: "DELETE",

                            headers: {
                                "Authorization":
                                    "Bearer " + token
                            }
                        }
                    );

                if (!response.ok) {

                    const errorData =
                        await response.json()
                            .catch(() => ({}));

                    throw new Error(
                        errorData.message ||
                        "Unable to delete account."
                    );
                }

                // Clear browser data only AFTER
                // backend deletion succeeds

                localStorage.clear();
                sessionStorage.clear();

                deleteAccountModal
                    .classList
                    .remove("active");

                VaultXToast.success(
                    "Your account has been permanently deleted."
                );

                setTimeout(
                    function () {

                        window.location.href =
                            "login.html";

                    },
                    1200
                );

            } catch (error) {

                console.error(
                    "Delete account failed:",
                    error
                );

                VaultXToast.error(
                    error.message ||
                    "Unable to delete account."
                );

                confirmDeleteAccountButton.disabled =
                    false;
            }
        }
    );
}


});
// ===============================================
// VaultX - Common Notification System
// notifications.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    const NOTIFICATION_STORAGE_KEY =
        "vaultxNotifications";

    const notificationButton =
        document.getElementById("notificationButton");

    const notificationPanel =
        document.getElementById("notificationPanel");

    const notificationList =
        document.getElementById("notificationList");

    const notificationDot =
        document.getElementById("notificationDot");

    const markAllReadButton =
        document.getElementById("markAllReadButton");

    const clearNotificationsButton =
        document.getElementById("clearNotificationsButton");

        let clearNotificationsModal = null;

let cancelClearNotificationsButton = null;

let confirmClearNotificationsButton = null;

    // ===============================================
    // Default Notifications
    // ===============================================

    const defaultNotifications = [
        {
            id: "welcome-notification",
            title: "Welcome to VaultX",
            message: "Your secure digital vault is ready to use.",
            type: "success",
            createdAt: Date.now(),
            read: false
        }
    ];


    // ===============================================
    // Get Notifications
    // ===============================================

    function getNotifications() {

        const savedData =
            localStorage.getItem(
                NOTIFICATION_STORAGE_KEY
            );

        if (!savedData) {

            saveNotifications(
                defaultNotifications
            );

            return [
                ...defaultNotifications
            ];
        }

        try {

            const parsedData =
                JSON.parse(savedData);

            if (Array.isArray(parsedData)) {
                return parsedData;
            }

            return [];

        } catch (error) {

            console.error(
                "Unable to load notifications:",
                error
            );

            return [];
        }
    }


    // ===============================================
    // Save Notifications
    // ===============================================

    function saveNotifications(notifications) {

        localStorage.setItem(
            NOTIFICATION_STORAGE_KEY,
            JSON.stringify(notifications)
        );
    }


    // ===============================================
    // Escape HTML
    // ===============================================

    function escapeHtml(value) {

        const element =
            document.createElement("div");

        element.textContent =
            String(value);

        return element.innerHTML;
    }


    // ===============================================
    // Notification Type Appearance
    // ===============================================

    function getNotificationAppearance(type) {

        const appearances = {

            folder: {
                icon: "fa-solid fa-folder-plus",
                className: "purple-notification"
            },

            document: {
                icon: "fa-solid fa-cloud-arrow-up",
                className: "blue-notification"
            },

            credential: {
                icon: "fa-solid fa-key",
                className: "orange-notification"
            },

            profile: {
                icon: "fa-solid fa-user-check",
                className: "green-notification"
            },

            settings: {
                icon: "fa-solid fa-gear",
                className: "purple-notification"
            },

            security: {
                icon: "fa-solid fa-shield-halved",
                className: "blue-notification"
            },

            success: {
                icon: "fa-solid fa-circle-check",
                className: "green-notification"
            },

            warning: {
                icon: "fa-solid fa-triangle-exclamation",
                className: "orange-notification"
            },

            delete: {
                icon: "fa-regular fa-trash-can",
                className: "red-notification"
            }
        };

        return (
            appearances[type] ||
            appearances.success
        );
    }


    // ===============================================
    // Relative Time
    // ===============================================

    function getRelativeTime(createdAt) {

        const createdTime =
            Number(createdAt);

        if (Number.isNaN(createdTime)) {
            return "Just now";
        }

        const difference =
            Date.now() - createdTime;

        const minute =
            60 * 1000;

        const hour =
            60 * minute;

        const day =
            24 * hour;

        if (difference < minute) {
            return "Just now";
        }

        if (difference < hour) {

            const minutes =
                Math.floor(
                    difference / minute
                );

            return (
                minutes +
                (minutes === 1
                    ? " minute ago"
                    : " minutes ago")
            );
        }

        if (difference < day) {

            const hours =
                Math.floor(
                    difference / hour
                );

            return (
                hours +
                (hours === 1
                    ? " hour ago"
                    : " hours ago")
            );
        }

        const days =
            Math.floor(
                difference / day
            );

        if (days === 1) {
            return "Yesterday";
        }

        if (days < 7) {
            return days + " days ago";
        }

        return new Date(
            createdTime
        ).toLocaleDateString();
    }


    // ===============================================
    // Update Notification Badge
    // ===============================================

    function updateNotificationBadge() {

        if (!notificationDot) {
            return;
        }

        const notifications =
            getNotifications();

        const unreadCount =
            notifications.filter(
                function (notification) {

                    return (
                        notification.read !== true
                    );
                }
            ).length;

        if (unreadCount > 0) {

            notificationDot.style.display =
                "block";

            notificationDot.setAttribute(
                "data-count",
                unreadCount
            );

            notificationDot.title =
                unreadCount +
                " unread notification" +
                (unreadCount === 1
                    ? ""
                    : "s");

        } else {

            notificationDot.style.display =
                "none";

            notificationDot.removeAttribute(
                "data-count"
            );

            notificationDot.title = "";
        }
    }


    // ===============================================
    // Render Notifications
    // ===============================================

    function renderNotifications() {

        if (!notificationList) {

            updateNotificationBadge();

            return;
        }

        const notifications =
            getNotifications();

        notificationList.innerHTML = "";

        if (notifications.length === 0) {

            notificationList.innerHTML = `
                <div class="empty-notification-message">

                    <i class="fa-regular fa-bell-slash"></i>

                    <p>No notifications available.</p>

                </div>
            `;

            updateNotificationBadge();

            return;
        }

        const sortedNotifications =
            [...notifications].sort(
                function (
                    firstNotification,
                    secondNotification
                ) {

                    return (
                        Number(
                            secondNotification.createdAt
                        ) -
                        Number(
                            firstNotification.createdAt
                        )
                    );
                }
            );

        sortedNotifications.forEach(
            function (notification) {

                const appearance =
                    getNotificationAppearance(
                        notification.type
                    );

                const notificationItem =
                    document.createElement("div");

                notificationItem.className =
                    "notification-item";

                notificationItem.dataset.id =
                    notification.id;

                if (
                    notification.read !== true
                ) {
                    notificationItem.classList.add(
                        "unread"
                    );
                }

                notificationItem.innerHTML = `

                    <div
                        class="notification-item-icon
                        ${appearance.className}">

                        <i class="${appearance.icon}"></i>

                    </div>

                    <div class="notification-item-content">

                        <strong>
                            ${escapeHtml(
                                notification.title
                            )}
                        </strong>

                        <p>
                            ${escapeHtml(
                                notification.message
                            )}
                        </p>

                        <span>
                            ${getRelativeTime(
                                notification.createdAt
                            )}
                        </span>

                    </div>
                `;

                notificationItem.addEventListener(
                    "click",
                    function () {

                        markNotificationAsRead(
                            notification.id
                        );
                    }
                );

                notificationList.appendChild(
                    notificationItem
                );
            }
        );

        updateNotificationBadge();
    }


    // ===============================================
    // Add Notification
    // ===============================================

    function addNotification(
        title,
        message,
        type = "success"
    ) {

        const notifications =
            getNotifications();

        const newNotification = {

            id:
                Date.now().toString() +
                "-" +
                Math.random()
                    .toString(16)
                    .slice(2),

            title:
                String(
                    title || "Notification"
                ),

            message:
                String(
                    message || ""
                ),

            type:
                String(
                    type || "success"
                ),

            createdAt:
                Date.now(),

            read:
                false
        };

        notifications.unshift(
            newNotification
        );

        saveNotifications(
            notifications.slice(0, 50)
        );

        renderNotifications();

        return newNotification;
    }


    // ===============================================
    // Mark One As Read
    // ===============================================

    function markNotificationAsRead(
        notificationId
    ) {

        const notifications =
            getNotifications();

        const updatedNotifications =
            notifications.map(
                function (notification) {

                    if (
                        notification.id ===
                        notificationId
                    ) {

                        return {
                            ...notification,
                            read: true
                        };
                    }

                    return notification;
                }
            );

        saveNotifications(
            updatedNotifications
        );

        renderNotifications();
    }


    // ===============================================
    // Mark All As Read
    // ===============================================

    function markAllNotificationsAsRead() {

        const notifications =
            getNotifications();

        const updatedNotifications =
            notifications.map(
                function (notification) {

                    return {
                        ...notification,
                        read: true
                    };
                }
            );

        saveNotifications(
            updatedNotifications
        );

        renderNotifications();
    }


    // ===============================================
    // Clear Notifications
    // ===============================================

    function clearAllNotifications() {

        saveNotifications([]);

        renderNotifications();
    }


    // ===============================================
    // Delete One Notification
    // ===============================================

    function deleteNotification(
        notificationId
    ) {

        const notifications =
            getNotifications();

        const updatedNotifications =
            notifications.filter(
                function (notification) {

                    return (
                        notification.id !==
                        notificationId
                    );
                }
            );

        saveNotifications(
            updatedNotifications
        );

        renderNotifications();
    }


    // ===============================================
    // Notification Panel Open / Close
    // ===============================================

    if (
        notificationButton &&
        notificationPanel
    ) {

        notificationButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                notificationPanel.classList.toggle(
                    "active"
                );
            }
        );
    }

    if (notificationPanel) {

        notificationPanel.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();
            }
        );
    }

    document.addEventListener(
        "click",
        function () {

            if (notificationPanel) {

                notificationPanel.classList.remove(
                    "active"
                );
            }
        }
    );

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                notificationPanel
            ) {

                notificationPanel.classList.remove(
                    "active"
                );
            }
        }
    );


    // ===============================================
    // Mark All Read Button
    // ===============================================

    if (markAllReadButton) {

        markAllReadButton.addEventListener(
            "click",
            function () {

                markAllNotificationsAsRead();
            }
        );
    }


    // ===============================================
    // Clear All Button
    // ===============================================

// ===============================================
// CLEAR NOTIFICATIONS MODAL
// ===============================================

function createClearNotificationsModal() {

    clearNotificationsModal =
        document.getElementById(
            "clearNotificationsModal"
        );

    if (!clearNotificationsModal) {

        clearNotificationsModal =
            document.createElement("div");

        clearNotificationsModal.id =
            "clearNotificationsModal";

        clearNotificationsModal.className =
            "modal-overlay";

        clearNotificationsModal.innerHTML = `

            <div class="delete-folder-modal">

                <div class="delete-modal-icon">
                    <i class="fa-regular fa-bell-slash"></i>
                </div>

                <h2>Clear Notifications?</h2>

                <p>
                    Are you sure you want to clear all notifications?
                    This action cannot be undone.
                </p>

                <div class="modal-buttons">

                    <button
                        type="button"
                        class="cancel-button"
                        id="cancelClearNotificationsButton">

                        Cancel

                    </button>

                    <button
                        type="button"
                        class="delete-folder-confirm-button"
                        id="confirmClearNotificationsButton">

                        Clear All

                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(
            clearNotificationsModal
        );
    }

    cancelClearNotificationsButton =
        clearNotificationsModal.querySelector(
            "#cancelClearNotificationsButton"
        );

    confirmClearNotificationsButton =
        clearNotificationsModal.querySelector(
            "#confirmClearNotificationsButton"
        );
}

createClearNotificationsModal();

function closeClearNotificationsModal() {

    if (!clearNotificationsModal) {
        return;
    }

    clearNotificationsModal.classList.remove(
        "active"
    );

    document.body.style.overflow = "";
}

createClearNotificationsModal();

if (clearNotificationsButton) {

    clearNotificationsButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();
            event.stopPropagation();

            notificationPanel.classList.remove(
                "active"
            );

            clearNotificationsModal.classList.add(
                "active"
            );

            document.body.style.overflow =
                "hidden";
        }
    );
}

if (cancelClearNotificationsButton) {

    cancelClearNotificationsButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeClearNotificationsModal();
        }
    );
}

if (confirmClearNotificationsButton) {

    confirmClearNotificationsButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();
            event.stopPropagation();

            clearAllNotifications();

            closeClearNotificationsModal();

            if (
                window.VaultXToast &&
                typeof window.VaultXToast.success ===
                "function"
            ) {

                window.VaultXToast.success(
                    "All notifications cleared successfully!"
                );
            }
        }
    );
}

if (clearNotificationsModal) {

    clearNotificationsModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                clearNotificationsModal
            ) {

                closeClearNotificationsModal();
            }
        }
    );
}


    // ===============================================
    // Global Notification API
    // ===============================================

    window.VaultXNotifications = {

        add:
            addNotification,

        getAll:
            getNotifications,

        render:
            renderNotifications,

        markAsRead:
            markNotificationAsRead,

        markAllRead:
            markAllNotificationsAsRead,

        delete:
            deleteNotification,

        clearAll:
            clearAllNotifications
    };


    // ===============================================
    // Initial Render
    // ===============================================

    renderNotifications();


    // Refresh relative time every minute
    setInterval(
        function () {

            renderNotifications();

        },
        60 * 1000
    );

});
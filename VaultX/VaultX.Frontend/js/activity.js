// ===============================================
// VaultX - Uploaded Document Activity System
// activity.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    const ACTIVITY_STORAGE_KEY =
        "vaultxRecentActivities";

    const activityList =
        document.getElementById("activityList");


    // ===============================================
    // Get Uploaded Document Activities
    // ===============================================

    function getActivities() {

        const savedData =
            localStorage.getItem(
                ACTIVITY_STORAGE_KEY
            );

        if (!savedData) {
            return [];
        }

        try {

            const parsedData =
                JSON.parse(savedData);

            if (!Array.isArray(parsedData)) {
                return [];
            }

            // Uploaded documents மட்டும் வைத்துக்கொள்ளும்
            const uploadedDocuments =
                parsedData.filter(
                    function (activity) {

                        return (
                            activity &&
                            activity.type === "document" &&
                            activity.action === "upload"
                        );
                    }
                );

            // பழைய unwanted activities-ஐ remove செய்யும்
            saveActivities(
                uploadedDocuments
            );

            return uploadedDocuments;

        } catch (error) {

            console.error(
                "Unable to load recent activities:",
                error
            );

            return [];
        }
    }


    // ===============================================
    // Save Activities
    // ===============================================

    function saveActivities(activities) {

        localStorage.setItem(
            ACTIVITY_STORAGE_KEY,
            JSON.stringify(activities)
        );
    }


    // ===============================================
    // Protect HTML
    // ===============================================

    function escapeActivityHtml(value) {

        const element =
            document.createElement("div");

        element.textContent =
            String(value);

        return element.innerHTML;
    }


    // ===============================================
    // Relative Time
    // ===============================================

    function getActivityRelativeTime(createdAt) {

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
    // Get Document Icon
    // ===============================================

    function getDocumentAppearance(fileName) {

        const name =
            String(fileName || "")
                .toLowerCase();


        if (name.endsWith(".pdf")) {

            return {
                icon:
                    "fa-regular fa-file-pdf",

                className:
                    "pdf-icon"
            };
        }


        if (
            name.endsWith(".doc") ||
            name.endsWith(".docx")
        ) {

            return {
                icon:
                    "fa-regular fa-file-word",

                className:
                    "doc-icon"
            };
        }


        if (
            name.endsWith(".jpg") ||
            name.endsWith(".jpeg") ||
            name.endsWith(".png") ||
            name.endsWith(".gif") ||
            name.endsWith(".webp")
        ) {

            return {
                icon:
                    "fa-regular fa-file-image",

                className:
                    "image-icon"
            };
        }


        return {
            icon:
                "fa-regular fa-file-lines",

            className:
                "doc-icon"
        };
    }


    // ===============================================
    // Render Uploaded Documents
    // ===============================================

    function renderActivities() {

        if (!activityList) {
            return;
        }

        const activities =
            getActivities();

        activityList.innerHTML = "";


        if (activities.length === 0) {

            activityList.innerHTML = `

                <div class="empty-activity-message">

                    <i class="fa-regular fa-file-lines"></i>

                    <p>
                        No recently uploaded documents.
                    </p>

                </div>
            `;

            return;
        }


        const sortedActivities =
            [...activities]
                .sort(
                    function (
                        firstActivity,
                        secondActivity
                    ) {

                        return (
                            Number(
                                secondActivity.createdAt
                            ) -
                            Number(
                                firstActivity.createdAt
                            )
                        );
                    }
                )
                .slice(0, 6);


        sortedActivities.forEach(
            function (activity) {

                const appearance =
                    getDocumentAppearance(
                        activity.title
                    );

                const activityItem =
                    document.createElement(
                        "div"
                    );

                activityItem.className =
                    "activity-item";

                activityItem.dataset.id =
                    activity.id;


                activityItem.innerHTML = `

                    <div
                        class="file-icon
                        ${appearance.className}">

                        <i class="${appearance.icon}"></i>

                    </div>


                    <div class="activity-details">

                        <strong>
                            ${escapeActivityHtml(
                                activity.title
                            )}
                        </strong>

                        <span>

                            Uploaded

                            ·

                            ${getActivityRelativeTime(
                                activity.createdAt
                            )}

                        </span>

                    </div>


                    <button
                        type="button"
                        class="more-button activity-delete-button"
                        title="Remove activity">

                        <i class="fa-solid fa-xmark"></i>

                    </button>
                `;


                activityList.appendChild(
                    activityItem
                );
            }
        );
    }


    // ===============================================
    // Add Uploaded Document Activity
    // ===============================================

    function addUploadedDocument(
        fileName
    ) {

        const documentName =
            String(fileName || "").trim();


        if (documentName === "") {
            return null;
        }


        const activities =
            getActivities();


        const newActivity = {

            id:
                Date.now().toString() +
                "-" +
                Math.random()
                    .toString(16)
                    .slice(2),

            title:
                documentName,

            description:
                "Document uploaded",

            type:
                "document",

            action:
                "upload",

            createdAt:
                Date.now()
        };


        activities.unshift(
            newActivity
        );


        saveActivities(
            activities.slice(0, 50)
        );


        renderActivities();


        return newActivity;
    }


    // ===============================================
    // Common Add Function
    // ===============================================

    function addActivity(
        title,
        description,
        type
    ) {

        const activityType =
            String(type || "")
                .toLowerCase();

        const activityDescription =
            String(description || "")
                .toLowerCase();


        // Document upload activity மட்டும் அனுமதிக்கப்படும்
        if (
            activityType !== "document" ||
            !activityDescription.includes(
                "uploaded"
            )
        ) {

            return null;
        }


        return addUploadedDocument(
            title
        );
    }


    // ===============================================
    // Delete One Activity
    // ===============================================

    function deleteActivity(activityId) {

        const activities =
            getActivities();


        const updatedActivities =
            activities.filter(
                function (activity) {

                    return (
                        activity.id !==
                        activityId
                    );
                }
            );


        saveActivities(
            updatedActivities
        );


        renderActivities();
    }


    // ===============================================
    // Clear All Activities
    // ===============================================

    function clearActivities() {

        saveActivities([]);

        renderActivities();
    }


    // ===============================================
    // Remove Button
    // ===============================================

    if (activityList) {

        activityList.addEventListener(
            "click",
            function (event) {

                const deleteButton =
                    event.target.closest(
                        ".activity-delete-button"
                    );


                if (!deleteButton) {
                    return;
                }


                const activityItem =
                    deleteButton.closest(
                        ".activity-item"
                    );


                if (!activityItem) {
                    return;
                }


                deleteActivity(
                    activityItem.dataset.id
                );
            }
        );
    }


    // ===============================================
    // Global Activity API
    // ===============================================

    window.VaultXActivity = {

        // Existing format support
        add:
            addActivity,

        // Recommended direct upload method
        addUpload:
            addUploadedDocument,

        getAll:
            getActivities,

        render:
            renderActivities,

        delete:
            deleteActivity,

        clear:
            clearActivities
    };


    // ===============================================
    // Initial Render
    // ===============================================

    renderActivities();


    // Update time every minute

    setInterval(
        function () {

            renderActivities();

        },
        60 * 1000
    );

});
// ===============================================
// VaultX - Folder Management
// folders.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    // ===============================================
    // HTML Elements
    // ===============================================

    const openFolderModalButton =
        document.getElementById("openFolderModal");

    const folderModal =
        document.getElementById("folderModal");

    const folderModalBox =
        document.querySelector(".folder-modal");

    const closeFolderModalButton =
        document.getElementById("closeFolderModal");

    const cancelFolderButton =
        document.getElementById("cancelFolderButton");

    const folderForm =
        document.getElementById("folderForm");

    const folderNameInput =
        document.getElementById("folderName");

    const folderDescriptionInput =
        document.getElementById("folderDescription");

    const folderGrid =
        document.getElementById("folderGrid");

    const totalFolders =
        document.getElementById("totalFolders");

    const folderSearch =
        document.getElementById("folderSearch");

    const folderSort =
        document.getElementById("folderSort");

    const emptyFolderMessage =
        document.getElementById("emptyFolderMessage");


    // ===============================================
    // Local Storage Key
    // ===============================================

    const STORAGE_KEY = "vaultxCreatedFolders";


    // ===============================================
    // Open Folder Modal
    // ===============================================

    if (openFolderModalButton && folderModal) {

        openFolderModalButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                folderModal.classList.add("active");

                document.body.style.overflow = "hidden";

                setTimeout(function () {

                    if (folderNameInput) {
                        folderNameInput.focus();
                    }

                }, 100);
            }
        );
    }


    // ===============================================
    // Close Folder Modal
    // ===============================================

    function closeFolderModal() {

        if (!folderModal) {
            return;
        }

        folderModal.classList.remove("active");

        document.body.style.overflow = "";

        if (folderForm) {
            folderForm.reset();
        }
    }


    // ===============================================
    // Prevent Modal Box From Closing
    // ===============================================

    if (folderModalBox) {

        folderModalBox.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

            }
        );
    }


    // ===============================================
    // Close Button
    // ===============================================

    if (closeFolderModalButton) {

        closeFolderModalButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                closeFolderModal();
            }
        );
    }


    // ===============================================
    // Cancel Button
    // ===============================================

    if (cancelFolderButton) {

        cancelFolderButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                closeFolderModal();
            }
        );
    }


    // ===============================================
    // Close When Clicking Overlay
    // ===============================================

    if (folderModal) {

        folderModal.addEventListener(
            "click",
            function (event) {

                if (event.target === folderModal) {
                    closeFolderModal();
                }

            }
        );
    }


    // ===============================================
    // Close With Escape Key
    // ===============================================

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                folderModal &&
                folderModal.classList.contains("active")
            ) {
                closeFolderModal();
            }

        }
    );


    // ===============================================
    // Get Saved Folders
    // ===============================================

    function getSavedFolders() {

        const savedData =
            localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return [];
        }

        try {

            const folders =
                JSON.parse(savedData);

            if (Array.isArray(folders)) {
                return folders;
            }

            return [];

        } catch (error) {

            console.error(
                "Unable to load folders:",
                error
            );

            return [];
        }
    }


    // ===============================================
    // Save Folders
    // ===============================================

    function saveFolders(folders) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(folders)
        );
    }


    // ===============================================
    // Protect HTML
    // ===============================================

    function escapeHtml(value) {

        const div =
            document.createElement("div");

        div.textContent = value;

        return div.innerHTML;
    }


    // ===============================================
    // Update Folder Count
    // ===============================================

    function updateFolderCount() {

        if (!folderGrid || !totalFolders) {
            return;
        }

        const allFolderCards =
            folderGrid.querySelectorAll(".folder-card");

        totalFolders.textContent =
            allFolderCards.length;
    }


    // ===============================================
    // Create Folder Card
    // ===============================================

    function createFolderCard(
        folder,
        addToBeginning = true
    ) {

        if (!folderGrid) {
            return;
        }

        const folderCard =
            document.createElement("div");

        folderCard.className = "folder-card";

        folderCard.dataset.id =
            folder.id;

        folderCard.dataset.name =
            folder.name.toLowerCase();

        folderCard.dataset.created =
            folder.createdAt || Date.now();

        folderCard.dataset.files = "0";


        folderCard.innerHTML = `

            <div class="folder-card-top">

                <div class="folder-icon-box purple-folder">

                    <i class="fa-solid fa-folder"></i>

                </div>

                <button
                    type="button"
                    class="folder-menu-button"
                    title="Folder options">

                    <i class="fa-solid fa-ellipsis-vertical"></i>

                </button>

            </div>

            <h3>
                ${escapeHtml(folder.name)}
            </h3>

            <p>
                0 files
            </p>

            <div class="folder-footer">

                <span>
                    Created today
                </span>

                <button
                    type="button"
                    class="open-folder-button">

                    Open

                </button>

            </div>
        `;


        if (addToBeginning) {

            folderGrid.prepend(folderCard);

        } else {

            folderGrid.appendChild(folderCard);
        }

        updateFolderCount();
    }


    // ===============================================
    // Load Saved Folders
    // ===============================================

    function loadSavedFolders() {

        const savedFolders =
            getSavedFolders();

        savedFolders.forEach(
            function (folder) {

                createFolderCard(
                    folder,
                    false
                );

            }
        );

        updateFolderCount();
    }


    loadSavedFolders();


    // ===============================================
    // Create New Folder
    // ===============================================

    if (folderForm) {

        folderForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                const folderName =
                    folderNameInput.value.trim();

                const folderDescription =
                    folderDescriptionInput
                        ? folderDescriptionInput.value.trim()
                        : "";


                // Empty Folder Name
                if (folderName === "") {

                    alert(
                        "Please enter a folder name."
                    );

                    folderNameInput.focus();

                    return;
                }


                const savedFolders =
                    getSavedFolders();


                // Check Duplicate Folder
                const duplicateFolder =
                    savedFolders.some(
                        function (folder) {

                            return (
                                folder.name
                                    .toLowerCase() ===
                                folderName
                                    .toLowerCase()
                            );

                        }
                    );


                if (duplicateFolder) {

                    alert(
                        "A folder with this name already exists."
                    );

                    folderNameInput.focus();

                    return;
                }


                // New Folder Object
                const newFolder = {

                    id:
                        Date.now().toString(),

                    name:
                        folderName,

                    description:
                        folderDescription,

                    createdAt:
                        Date.now()
                };


                // Save to Local Storage
                savedFolders.unshift(
                    newFolder
                );

                saveFolders(
                    savedFolders
                );


                // Add Folder Card
                createFolderCard(
                    newFolder,
                    true
                );


                // Add Notification
                if (
                    window.VaultXNotifications &&
                    typeof window.VaultXNotifications.add ===
                    "function"
                ) {

                    window.VaultXNotifications.add(

                        "Folder Created",

                        newFolder.name +
                        " folder was created successfully.",

                        "folder"

                    );
                }


                // Close Modal
                closeFolderModal();


                // Apply Search
                applyFolderSearch();

            }
        );
    }


    // ===============================================
    // Search Folders
    // ===============================================

    function applyFolderSearch() {

        if (!folderGrid) {
            return;
        }

        const searchValue =
            folderSearch
                ? folderSearch.value
                    .trim()
                    .toLowerCase()
                : "";

        const folderCards =
            folderGrid.querySelectorAll(
                ".folder-card"
            );

        let visibleFolders = 0;


        folderCards.forEach(
            function (folderCard) {

                const folderName =
                    folderCard.dataset.name || "";

                const isVisible =
                    folderName.includes(
                        searchValue
                    );


                if (isVisible) {

                    folderCard.style.display =
                        "";

                    visibleFolders++;

                } else {

                    folderCard.style.display =
                        "none";
                }

            }
        );


        if (emptyFolderMessage) {

            emptyFolderMessage.style.display =
                visibleFolders === 0
                    ? "block"
                    : "none";
        }
    }


    if (folderSearch) {

        folderSearch.addEventListener(
            "input",
            applyFolderSearch
        );
    }


    // ===============================================
    // Sort Folders
    // ===============================================

    function sortFolders() {

        if (!folderGrid || !folderSort) {
            return;
        }

        const folderCards =
            Array.from(
                folderGrid.querySelectorAll(
                    ".folder-card"
                )
            );

        const sortValue =
            folderSort.value;


        folderCards.sort(
            function (
                firstCard,
                secondCard
            ) {

                if (sortValue === "name") {

                    return firstCard.dataset.name
                        .localeCompare(
                            secondCard.dataset.name
                        );
                }


                if (sortValue === "newest") {

                    return (
                        Number(
                            secondCard.dataset.created || 0
                        ) -
                        Number(
                            firstCard.dataset.created || 0
                        )
                    );
                }


                if (sortValue === "files") {

                    return (
                        Number(
                            secondCard.dataset.files || 0
                        ) -
                        Number(
                            firstCard.dataset.files || 0
                        )
                    );
                }


                return 0;
            }
        );


        folderCards.forEach(
            function (folderCard) {

                folderGrid.appendChild(
                    folderCard
                );

            }
        );
    }


    if (folderSort) {

        folderSort.addEventListener(
            "change",
            sortFolders
        );
    }


    // ===============================================
    // Folder Card Buttons
    // ===============================================

    if (folderGrid) {

        folderGrid.addEventListener(
            "click",
            function (event) {

                const openButton =
                    event.target.closest(
                        ".open-folder-button"
                    );

                const menuButton =
                    event.target.closest(
                        ".folder-menu-button"
                    );


                if (openButton) {

                    const folderCard =
                        openButton.closest(
                            ".folder-card"
                        );

                    const folderName =
                        folderCard
                            .querySelector("h3")
                            .textContent
                            .trim();

                    alert(
                        folderName +
                        " folder opened."
                    );
                }


                if (menuButton) {

                    event.preventDefault();

                    const folderCard =
                        menuButton.closest(
                            ".folder-card"
                        );

                    const folderId =
                        folderCard.dataset.id;

                    if (!folderId) {

                        alert(
                            "Default folders cannot be deleted."
                        );

                        return;
                    }


                    const confirmDelete =
                        confirm(
                            "Do you want to delete this folder?"
                        );


                    if (confirmDelete) {

                        deleteFolder(
                            folderId,
                            folderCard
                        );
                    }
                }

            }
        );
    }


    // ===============================================
    // Delete Folder
    // ===============================================

    function deleteFolder(
        folderId,
        folderCard
    ) {

        const savedFolders =
            getSavedFolders();

        const folderNameElement =
            folderCard.querySelector("h3");

        const deletedFolderName =
            folderNameElement
                ? folderNameElement.textContent.trim()
                : "Folder";


        const updatedFolders =
            savedFolders.filter(
                function (folder) {

                    return folder.id !== folderId;

                }
            );


        saveFolders(
            updatedFolders
        );

        folderCard.remove();

        updateFolderCount();

        applyFolderSearch();


        // Delete Notification
        if (
            window.VaultXNotifications &&
            typeof window.VaultXNotifications.add ===
            "function"
        ) {

            window.VaultXNotifications.add(

                "Folder Deleted",

                deletedFolderName +
                " folder was deleted.",

                "folder"

            );
        }
    }


    // ===============================================
    // Initial Updates
    // ===============================================

    updateFolderCount();

    applyFolderSearch();

});
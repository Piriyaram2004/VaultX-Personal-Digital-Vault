// ===============================================
// VaultX - Folder Management
// folders.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    // ===============================================
    // HTML ELEMENTS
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
// Delete Folder Modal
// ===============================================

const deleteFolderModal =
    document.getElementById(
        "deleteFolderModal"
    );

const deleteFolderMessage =
    document.getElementById(
        "deleteFolderMessage"
    );

const cancelDeleteFolderButton =
    document.getElementById(
        "cancelDeleteFolderButton"
    );

const confirmDeleteFolderButton =
    document.getElementById(
        "confirmDeleteFolderButton"
    );

let selectedFolderCard = null;
let selectedFolderId = null;

// ===============================================
// RENAME FOLDER MODAL
// ===============================================

const renameFolderModal =
    document.getElementById(
        "renameFolderModal"
    );

const renameFolderInput =
    document.getElementById(
        "renameFolderInput"
    );

const closeRenameFolderModal =
    document.getElementById(
        "closeRenameFolderModal"
    );

const cancelRenameFolderButton =
    document.getElementById(
        "cancelRenameFolderButton"
    );

const confirmRenameFolderButton =
    document.getElementById(
        "confirmRenameFolderButton"
    );

let selectedRenameFolderCard =
    null;

let selectedRenameFolderId =
    null;


    // ===============================================
    // LOCAL STORAGE KEY
    // ===============================================

    const STORAGE_KEY =
        "vaultxCreatedFolders";


    // ===============================================
    // DASHBOARD STATISTICS
    // ===============================================

    function updateDashboardFolderCount(
        folderCount
    ) {

        if (
            window.VaultXDashboardStats &&
            typeof window.VaultXDashboardStats.set ===
            "function"
        ) {

            window.VaultXDashboardStats.set(
                "folders",
                folderCount
            );
        }
    }


    // ===============================================
    // OPEN FOLDER MODAL
    // ===============================================

    if (
        openFolderModalButton &&
        folderModal
    ) {

        openFolderModalButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                folderModal.classList.add(
                    "active"
                );

                document.body.style.overflow =
                    "hidden";

                setTimeout(
                    function () {

                        if (folderNameInput) {

                            folderNameInput.focus();
                        }

                    },
                    100
                );
            }
        );
    }


    // ===============================================
    // CLOSE FOLDER MODAL
    // ===============================================

    function closeFolderModal() {

        if (!folderModal) {
            return;
        }

        folderModal.classList.remove(
            "active"
        );

        document.body.style.overflow =
            "";

        if (folderForm) {

            folderForm.reset();
        }
    }


    // ===============================================
    // PREVENT MODAL BOX FROM CLOSING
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
    // CLOSE BUTTON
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
    // CANCEL BUTTON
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
    // CLOSE WHEN CLICKING OVERLAY
    // ===============================================

    if (folderModal) {

        folderModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === folderModal
                ) {

                    closeFolderModal();
                }
            }
        );
    }


    // ===============================================
    // CLOSE WITH ESCAPE KEY
    // ===============================================

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                folderModal &&
                folderModal.classList.contains(
                    "active"
                )
            ) {

                closeFolderModal();
            }
        }
    );


    // ===============================================
    // GET SAVED FOLDERS
    // ===============================================

    function getSavedFolders() {

        const savedData =
            localStorage.getItem(
                STORAGE_KEY
            );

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
    // SAVE FOLDERS
    // ===============================================

    function saveFolders(folders) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(folders)
        );
    }


    // ===============================================
    // PROTECT HTML
    // ===============================================

    function escapeHtml(value) {

        const div =
            document.createElement("div");

        div.textContent =
            String(value || "");

        return div.innerHTML;
    }


    // ===============================================
    // UPDATE FOLDER COUNT
    // ===============================================

    function updateFolderCount() {

        if (!folderGrid) {
            return;
        }

        const allFolderCards =
            folderGrid.querySelectorAll(
                ".folder-card"
            );

        const folderCount =
            allFolderCards.length;


        if (totalFolders) {

            totalFolders.textContent =
                folderCount;
        }


        // Dashboard count sync

        updateDashboardFolderCount(
            folderCount
        );
    }


    // ===============================================
    // CREATE FOLDER CARD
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

        folderCard.className =
            "folder-card";

        folderCard.dataset.id =
            folder.id;

        folderCard.dataset.name =
            folder.name.toLowerCase();

        folderCard.dataset.created =
            folder.createdAt ||
            Date.now();

        folderCard.dataset.files =
            "0";


        folderCard.innerHTML = `

            <div class="folder-card-top">

                <div class="folder-icon-box purple-folder">

                    <i class="fa-solid fa-folder"></i>

                </div>

                <div class="folder-card-actions">

    <button
        type="button"
        class="folder-rename-button"
        title="Rename folder">

        <i class="fa-regular fa-pen-to-square"></i>

    </button>

    <button
        type="button"
        class="folder-menu-button"
        title="Delete folder">

        <i class="fa-regular fa-trash-can"></i>

    </button>

</div>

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

            folderGrid.prepend(
                folderCard
            );

        } else {

            folderGrid.appendChild(
                folderCard
            );
        }


        updateFolderCount();
    }


    // ===============================================
    // LOAD SAVED FOLDERS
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
    // CREATE NEW FOLDER
    // ===============================================

    if (folderForm) {

        folderForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const folderName =
                    folderNameInput
                        ? folderNameInput.value.trim()
                        : "";

                const folderDescription =
                    folderDescriptionInput
                        ? folderDescriptionInput.value.trim()
                        : "";


                // Empty folder name

                if (folderName === "") {

                   VaultXToast.warning(
    "Please enter a folder name."
);

                    if (folderNameInput) {

                        folderNameInput.focus();
                    }

                    return;
                }


                const savedFolders =
                    getSavedFolders();


                // Check saved-folder duplicate

                const duplicateSavedFolder =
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


                // Check default-folder duplicate

                const allFolderCards =
                    folderGrid
                        ? folderGrid.querySelectorAll(
                            ".folder-card"
                        )
                        : [];

                let duplicateDefaultFolder =
                    false;


                allFolderCards.forEach(
                    function (folderCard) {

                        const cardName =
                            folderCard
                                .querySelector("h3")
                                ?.textContent
                                .trim()
                                .toLowerCase();

                        if (
                            cardName ===
                            folderName.toLowerCase()
                        ) {

                            duplicateDefaultFolder =
                                true;
                        }
                    }
                );


                if (
                    duplicateSavedFolder ||
                    duplicateDefaultFolder
                ) {

                    VaultXToast.warning(
    "A folder with this name already exists."
);

                    if (folderNameInput) {

                        folderNameInput.focus();
                    }

                    return;
                }


                // New folder object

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


                // Save to localStorage

                savedFolders.unshift(
                    newFolder
                );

                saveFolders(
                    savedFolders
                );


                // Add folder card

                createFolderCard(
                    newFolder,
                    true
                );


                // Add notification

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
                VaultXToast.success(
    "Folder created successfully!"
);


                closeFolderModal();

                applyFolderSearch();
            }
        );
    }


    // ===============================================
    // SEARCH FOLDERS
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

        let visibleFolders =
            0;


        folderCards.forEach(
            function (folderCard) {

                const folderName =
                    folderCard.dataset.name ||
                    "";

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
    // SORT FOLDERS
    // ===============================================

    function sortFolders() {

        if (
            !folderGrid ||
            !folderSort
        ) {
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

                if (
                    sortValue === "name"
                ) {

                    return firstCard.dataset.name
                        .localeCompare(
                            secondCard.dataset.name
                        );
                }


                if (
                    sortValue === "newest"
                ) {

                    return (
                        Number(
                            secondCard.dataset.created ||
                            0
                        ) -
                        Number(
                            firstCard.dataset.created ||
                            0
                        )
                    );
                }


                if (
                    sortValue === "files"
                ) {

                    return (
                        Number(
                            secondCard.dataset.files ||
                            0
                        ) -
                        Number(
                            firstCard.dataset.files ||
                            0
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
// FOLDER CARD BUTTONS
// ===============================================

if (folderGrid) {

    folderGrid.addEventListener(
        "click",
        function (event) {

            const openButton =
                event.target.closest(
                    ".open-folder-button"
                );

            const renameButton =
                event.target.closest(
                    ".folder-rename-button"
                );

            const menuButton =
                event.target.closest(
                    ".folder-menu-button"
                );


            // ===============================================
            // OPEN FOLDER
            // ===============================================

            if (openButton) {

                event.preventDefault();

                const folderCard =
                    openButton.closest(
                        ".folder-card"
                    );

                if (!folderCard) {
                    return;
                }

                const folderNameElement =
                    folderCard.querySelector("h3");

                const folderName =
                    folderNameElement
                        ? folderNameElement.textContent.trim()
                        : "Folder";

                VaultXToast.info(
                    folderName +
                    " folder opened."
                );

                return;
            }


            // ===============================================
            // RENAME FOLDER
            // ===============================================

            if (renameButton) {

                event.preventDefault();
                event.stopPropagation();

                const folderCard =
                    renameButton.closest(
                        ".folder-card"
                    );

                if (!folderCard) {
                    return;
                }

                const folderId =
                    folderCard.dataset.id;

                if (!folderId) {

                    VaultXToast.warning(
                        "Default folders cannot be renamed."
                    );

                    return;
                }

                if (
                    !renameFolderModal ||
                    !renameFolderInput
                ) {

                    VaultXToast.error(
                        "Rename folder modal is unavailable."
                    );

                    return;
                }

                selectedRenameFolderCard =
                    folderCard;

                selectedRenameFolderId =
                    folderId;

                const folderNameElement =
                    folderCard.querySelector("h3");

                renameFolderInput.value =
                    folderNameElement
                        ? folderNameElement.textContent.trim()
                        : "";

                renameFolderModal.classList.add(
                    "active"
                );

                document.body.style.overflow =
                    "hidden";

                setTimeout(
                    function () {

                        renameFolderInput.focus();
                        renameFolderInput.select();
                    },
                    100
                );

                return;
            }


            // ===============================================
            // DELETE FOLDER
            // ===============================================

            if (menuButton) {

                event.preventDefault();
                event.stopPropagation();

                const folderCard =
                    menuButton.closest(
                        ".folder-card"
                    );

                if (!folderCard) {
                    return;
                }

                const folderId =
                    folderCard.dataset.id;

                if (!folderId) {

                    VaultXToast.warning(
                        "Default folders cannot be deleted."
                    );

                    return;
                }

                if (!deleteFolderModal) {

                    VaultXToast.error(
                        "Delete folder modal is unavailable."
                    );

                    return;
                }

                const folderNameElement =
                    folderCard.querySelector("h3");

                const folderName =
                    folderNameElement
                        ? folderNameElement.textContent.trim()
                        : "this folder";

                selectedFolderCard =
                    folderCard;

                selectedFolderId =
                    folderId;

                if (deleteFolderMessage) {

                    deleteFolderMessage.textContent =
                        'Are you sure you want to delete "' +
                        folderName +
                        '"?';
                }

                deleteFolderModal.classList.add(
                    "active"
                );

                document.body.style.overflow =
                    "hidden";

                return;
            }
        }
    );
}


    
    // ===============================================
    // DELETE FOLDER
    // ===============================================

    function deleteFolder(
        folderId,
        folderCard
    ) {

        const savedFolders =
            getSavedFolders();

        const folderNameElement =
            folderCard.querySelector(
                "h3"
            );

        const deletedFolderName =
            folderNameElement
                ? folderNameElement
                    .textContent
                    .trim()
                : "Folder";


        const updatedFolders =
            savedFolders.filter(
                function (folder) {

                    return (
                        folder.id !==
                        folderId
                    );
                }
            );


        saveFolders(
            updatedFolders
        );

        folderCard.remove();

        updateFolderCount();

        applyFolderSearch();


        // Delete notification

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
    // INITIAL UPDATES
    // ===============================================

    updateFolderCount();

    applyFolderSearch();

    // ===============================================
// CLOSE RENAME FOLDER MODAL
// ===============================================

function closeRenameFolderModalBox() {

    if (!renameFolderModal) {
        return;
    }

    renameFolderModal.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

    if (renameFolderInput) {
        renameFolderInput.value = "";
    }

    selectedRenameFolderCard =
        null;

    selectedRenameFolderId =
        null;
}


// ===============================================
// CLOSE RENAME BUTTON
// ===============================================

if (closeRenameFolderModal) {

    closeRenameFolderModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeRenameFolderModalBox();
        }
    );
}


// ===============================================
// CANCEL RENAME BUTTON
// ===============================================

if (cancelRenameFolderButton) {

    cancelRenameFolderButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeRenameFolderModalBox();
        }
    );
}


// ===============================================
// CONFIRM RENAME FOLDER
// ===============================================

if (confirmRenameFolderButton) {

    confirmRenameFolderButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            if (
                !selectedRenameFolderCard ||
                !selectedRenameFolderId ||
                !renameFolderInput
            ) {
                return;
            }

            const newFolderName =
                renameFolderInput.value.trim();

            if (newFolderName === "") {

                VaultXToast.warning(
                    "Folder name cannot be empty."
                );

                renameFolderInput.focus();

                return;
            }

            const savedFolders =
                getSavedFolders();

            const duplicateFolder =
                savedFolders.some(
                    function (folder) {

                        return (
                            folder.id !==
                                selectedRenameFolderId &&
                            folder.name
                                .toLowerCase() ===
                            newFolderName.toLowerCase()
                        );
                    }
                );

            if (duplicateFolder) {

                VaultXToast.warning(
                    "A folder with this name already exists."
                );

                renameFolderInput.focus();

                return;
            }

            const oldFolderName =
                selectedRenameFolderCard
                    .querySelector("h3")
                    .textContent
                    .trim();

            const updatedFolders =
                savedFolders.map(
                    function (folder) {

                        if (
                            folder.id ===
                            selectedRenameFolderId
                        ) {

                            return {
                                ...folder,
                                name: newFolderName
                            };
                        }

                        return folder;
                    }
                );

            saveFolders(
                updatedFolders
            );

            selectedRenameFolderCard
                .querySelector("h3")
                .textContent =
                newFolderName;

            selectedRenameFolderCard.dataset.name =
                newFolderName.toLowerCase();

            if (
                window.VaultXNotifications &&
                typeof window.VaultXNotifications.add ===
                "function"
            ) {

                window.VaultXNotifications.add(
                    "Folder Renamed",
                    oldFolderName +
                        " was renamed to " +
                        newFolderName +
                        ".",
                    "folder"
                );
            }

            VaultXToast.success(
                "Folder renamed successfully!"
            );

            applyFolderSearch();

            closeRenameFolderModalBox();
        }
    );
}

    // ===============================================
// DELETE FOLDER MODAL BUTTONS
// ===============================================

if (cancelDeleteFolderButton) {

    cancelDeleteFolderButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            deleteFolderModal.classList.remove(
                "active"
            );

            selectedFolderCard = null;
            selectedFolderId = null;
        }
    );
}


if (confirmDeleteFolderButton) {

    confirmDeleteFolderButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            if (
                !selectedFolderCard ||
                !selectedFolderId
            ) {
                return;
            }

            deleteFolder(
                selectedFolderId,
                selectedFolderCard
            );

            VaultXToast.success(
    "Folder deleted successfully!"
);

            deleteFolderModal.classList.remove(
                "active"
            );

            selectedFolderCard = null;
            selectedFolderId = null;
        }
    );
}

});
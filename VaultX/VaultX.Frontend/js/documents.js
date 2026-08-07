// ===============================================
// VaultX - Document Management
// documents.js
// ===============================================

const API_BASE_URL = "https://localhost:7241";

const token =
    localStorage.getItem("vaultxToken");

    if (!token) {
    window.location.href = "login.html";
}
var folderNameMap = {};
// =================================
// GET ELEMENTS
// =================================

var uploadModal =
    document.getElementById("uploadModal");

var openUploadModal =
    document.getElementById("openUploadModal");

var closeUploadModal =
    document.getElementById("closeUploadModal");

var cancelUploadButton =
    document.getElementById("cancelUploadButton");

var uploadForm =
    document.getElementById("uploadForm");

var documentTableBody =
    document.getElementById("documentTableBody");

var documentSearch =
    document.getElementById("documentSearch");

var folderFilter =
    document.getElementById("folderFilter");

var fileTypeFilter =
    document.getElementById("fileTypeFilter");

var emptyDocumentMessage =
    document.getElementById("emptyDocumentMessage");

var documentFile =
    document.getElementById("documentFile");

var fileUploadText =
    document.querySelector(".file-upload-box p");

    // =================================
// RENAME DOCUMENT MODAL
// =================================

var renameDocumentModal =
    document.getElementById(
        "renameDocumentModal"
    );

var renameDocumentInput =
    document.getElementById(
        "renameDocumentInput"
    );

var closeRenameDocumentModal =
    document.getElementById(
        "closeRenameDocumentModal"
    );

var cancelRenameDocumentButton =
    document.getElementById(
        "cancelRenameDocumentButton"
    );

var confirmRenameDocumentButton =
    document.getElementById(
        "confirmRenameDocumentButton"
    );

var selectedDocumentRow =
    null;

var selectedDocumentTitle =
    null;

    // =================================
// DELETE DOCUMENT MODAL
// =================================

var deleteDocumentModal =
    document.getElementById(
        "deleteDocumentModal"
    );

var deleteDocumentMessage =
    document.getElementById(
        "deleteDocumentMessage"
    );

var cancelDeleteDocumentButton =
    document.getElementById(
        "cancelDeleteDocumentButton"
    );

var confirmDeleteDocumentButton =
    document.getElementById(
        "confirmDeleteDocumentButton"
    );

var selectedDeleteRow =
    null;

var selectedDeleteName =
    "";

// =================================
// COMMON NOTIFICATION FUNCTION
// =================================

function addDocumentNotification(
    title,
    message,
    type
) {
    if (
        window.VaultXNotifications &&
        typeof window.VaultXNotifications.add ===
        "function"
    ) {
        window.VaultXNotifications.add(
            title,
            message,
            type
        );
    }
}


// =================================
// RECENT UPLOAD ACTIVITY
// =================================

function addDocumentUploadActivity(
    fileName
) {
    if (
        window.VaultXActivity &&
        typeof window.VaultXActivity.addUpload ===
        "function"
    ) {
        window.VaultXActivity.addUpload(
            fileName
        );

        return;
    }

    if (
        window.VaultXActivity &&
        typeof window.VaultXActivity.add ===
        "function"
    ) {
        window.VaultXActivity.add(
            fileName,
            "Document uploaded",
            "document"
        );
    }
}


// =================================
// PROTECT HTML
// =================================

function escapeDocumentHtml(value) {

    var element =
        document.createElement("div");

    element.textContent =
        String(value);

    return element.innerHTML;
}


// =================================
// OPEN MODAL
// =================================

if (
    openUploadModal &&
    uploadModal
) {
    openUploadModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            uploadModal.classList.add(
                "show-modal"
            );

            document.body.style.overflow =
                "hidden";
        }
    );
}


// =================================
// CLOSE MODAL
// =================================

function closeDocumentModal() {

    if (!uploadModal) {
        return;
    }

    uploadModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "auto";
}


if (closeUploadModal) {

    closeUploadModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeDocumentModal();
        }
    );
}


if (cancelUploadButton) {

    cancelUploadButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeDocumentModal();
        }
    );
}


// Close modal when clicking outside

window.addEventListener(
    "click",
    function (event) {

        if (
            uploadModal &&
            event.target === uploadModal
        ) {
            closeDocumentModal();
        }
    }
);


// Close modal using Escape key

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            uploadModal &&
            uploadModal.classList.contains(
                "show-modal"
            )
        ) {
            closeDocumentModal();
        }
    }
);


// =================================
// SHOW SELECTED FILE NAME
// =================================

if (
    documentFile &&
    fileUploadText
) {
    documentFile.addEventListener(
        "change",
        function () {

            if (
                documentFile.files.length > 0
            ) {
                fileUploadText.innerText =
                    "Selected: " +
                    documentFile.files[0].name;
            } else {
                fileUploadText.innerText =
                    "Click here to select a file from your computer";
            }
        }
    );
}

// ===============================================
// LOAD REAL FOLDERS FROM BACKEND
// ===============================================

async function loadFoldersForDocuments() {

    var documentFolderInput =
        document.getElementById(
            "documentFolder"
        );

    var folderFilterInput =
        document.getElementById(
            "folderFilter"
        );

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/Folder`,
            {
                method: "GET",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                }
            }
        );

        if (response.status === 401) {

            localStorage.removeItem(
                "vaultxToken"
            );

            window.location.href =
                "login.html";

            return;
        }

        if (!response.ok) {

            throw new Error(
                "Unable to load folders."
            );
        }

        const folders =
            await response.json();

            folderNameMap = {};

folders.forEach(function (folder) {

    folderNameMap[folder.id] =
        folder.name;
});


        // ===============================================
        // UPLOAD DOCUMENT FOLDER DROPDOWN
        // ===============================================

        if (documentFolderInput) {

            documentFolderInput.innerHTML = `
                <option value="">
                    Select folder
                </option>
            `;

            folders.forEach(
                function (folder) {

                    const option =
                        document.createElement(
                            "option"
                        );

                    option.value =
                        folder.id;

                    option.textContent =
                        folder.name;

                    documentFolderInput.appendChild(
                        option
                    );
                }
            );
        }


        // ===============================================
        // DOCUMENT PAGE FILTER DROPDOWN
        // ===============================================

        if (folderFilterInput) {

            folderFilterInput.innerHTML = `
                <option value="all">
                    All Folders
                </option>
            `;

            folders.forEach(
                function (folder) {

                    const option =
                        document.createElement(
                            "option"
                        );

                    option.value =
                        folder.id;

                    option.textContent =
                        folder.name;

                    folderFilterInput.appendChild(
                        option
                    );
                }
            );
        }
await loadDocumentsFromBackend(
    "all"
);
    } catch (error) {

        console.error(
            "Folder loading error:",
            error
        );

        VaultXToast.error(
            "Unable to load folders."
        );
    }
}


loadFoldersForDocuments();
// ===============================================
// CREATE DOCUMENT ROW FROM BACKEND
// ===============================================

function createBackendDocumentRow(
    documentItem
) {

    if (!documentTableBody) {
        return;
    }

    var fileName =
        documentItem.fileName || "";

    var fileExtension =
        fileName.includes(".")
            ? fileName
                .split(".")
                .pop()
                .toLowerCase()
            : "";

    var fileType =
        getFileType(
            fileExtension
        );

    var iconClass =
        getDocumentIcon(
            fileType
        );

    var colourClass =
        getDocumentColour(
            fileType
        );

    var folderName =
        folderNameMap[
            documentItem.folderId
        ] || "Unknown Folder";

    var fileSize =
        convertFileSize(
            documentItem.fileSize
        );

    var uploadedDate =
        documentItem.uploadedAt
            ? new Date(
                documentItem.uploadedAt
            ).toLocaleDateString()
            : "";

    var newRow =
        document.createElement("tr");

    newRow.className =
        "document-row";

    newRow.setAttribute(
        "data-id",
        documentItem.id
    );

    newRow.setAttribute(
        "data-name",
        fileName.toLowerCase()
    );

    newRow.setAttribute(
        "data-type",
        fileType
    );

    newRow.setAttribute(
        "data-folder",
        documentItem.folderId
    );

    newRow.setAttribute(
        "data-size-bytes",
        documentItem.fileSize
    );

    newRow.innerHTML = `

        <td>

            <div class="document-name">

                <div class="document-icon ${colourClass}">

                    <i class="${iconClass}"></i>

                </div>

                <div>

                    <strong>
                        ${escapeDocumentHtml(
                            fileName
                        )}
                    </strong>

                    <span>
                        ${getDocumentLabel(
                            fileType
                        )}
                    </span>

                </div>

            </div>

        </td>

        <td>

            <span class="folder-badge">
                ${escapeDocumentHtml(
                    folderName
                )}
            </span>

        </td>

        <td class="document-size">
            ${escapeDocumentHtml(
                fileSize
            )}
        </td>

        <td>
            ${escapeDocumentHtml(
                uploadedDate
            )}
        </td>

        <td>

            <div class="document-actions">

                <button
                    type="button"
                    class="action-button view-button"
                    title="View">

                    <i class="fa-regular fa-eye"></i>

                </button>

                <button
                    type="button"
                    class="action-button download-button"
                    title="Download">

                    <i class="fa-solid fa-download"></i>

                </button>

                <button
                    type="button"
                    class="action-button rename-button"
                    title="Rename">

                    <i class="fa-regular fa-pen-to-square"></i>

                </button>

                <button
                    type="button"
                    class="action-button delete-button"
                    title="Delete">

                    <i class="fa-regular fa-trash-can"></i>

                </button>

            </div>

        </td>
    `;

    documentTableBody.appendChild(
        newRow
    );
}
// ===============================================
// LOAD DOCUMENTS FROM BACKEND
// ===============================================

async function loadDocumentsFromBackend(
    folderId = "all"
) {

    try {

        var url;

        if (folderId === "all") {

            url =
                `${API_BASE_URL}/api/Document/search`;

        } else {

            url =
                `${API_BASE_URL}/api/Document/folder/${folderId}`;
        }


        const response =
            await fetch(
                url,
                {
                    method: "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


        if (response.status === 401) {

            localStorage.removeItem(
                "vaultxToken"
            );

            window.location.href =
                "login.html";

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Unable to load documents."
            );
        }


        const documents =
            await response.json();


        // Remove Hapi's demo/static rows
        documentTableBody
            .querySelectorAll(
                ".document-row"
            )
            .forEach(
                function (row) {

                    row.remove();
                }
            );


        // Add real SQL documents
        documents.forEach(
            function (documentItem) {

                createBackendDocumentRow(
                    documentItem
                );
            }
        );


        updateDocumentCount();

        filterDocuments();


    } catch (error) {

        console.error(
            "Document loading error:",
            error
        );

        VaultXToast.error(
            "Unable to load documents."
        );
    }
}
// =================================
// UPLOAD DOCUMENT
// =================================

if (
    uploadForm &&
    documentTableBody &&
    documentFile
) {
    uploadForm.addEventListener(
        "submit",
       async function (event) {

            event.preventDefault();

            var documentNameInput =
                document.getElementById(
                    "documentName"
                );

            var documentFolderInput =
                document.getElementById(
                    "documentFolder"
                );

            var documentName =
                documentNameInput
                    ? documentNameInput.value.trim()
                    : "";

            var documentFolder =
                documentFolderInput
                    ? documentFolderInput.value
                    : "";

                    var documentFolderName =
    documentFolderInput &&
    documentFolderInput.selectedIndex >= 0
        ? documentFolderInput.options[
              documentFolderInput.selectedIndex
          ].textContent.trim()
        : "";


            if (
                documentFile.files.length === 0
            ) {
                VaultXToast.warning(
    "Please choose a document."
);

                return;
            }


            if (documentName === "") {

                VaultXToast.warning(
    "Please enter document name."
);

                return;
            }


            if (documentFolder === "") {

                VaultXToast.warning(
    "Please select a folder."
);

                return;
            }


            var selectedFile =
                documentFile.files[0];

            var fileName =
                selectedFile.name;

            var fileExtension =
                fileName
                    .split(".")
                    .pop()
                    .toLowerCase();

            var fileSizeBytes =
                selectedFile.size;

            var fileSize =
                convertFileSize(
                    fileSizeBytes
                );

            var fileType =
                getFileType(
                    fileExtension
                );

            var iconClass =
                getDocumentIcon(
                    fileType
                );

            var colourClass =
                getDocumentColour(
                    fileType
                );

           var folderValue =
    documentFolder;

            var fullDocumentName =
                documentName +
                "." +
                fileExtension;

                try {

    const response = await fetch(
        `${API_BASE_URL}/api/Document`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                folderId: documentFolder,
                fileName: fullDocumentName,
                filePath: "documents/" + fullDocumentName,
                fileSize: selectedFile.size
            })
        }
    );

    if (response.status === 401) {

        localStorage.removeItem(
            "vaultxToken"
        );

        window.location.href =
            "login.html";

        return;
    }

    if (!response.ok) {

        const errorText =
            await response.text();

        console.error(
            "Upload failed:",
            errorText
        );

        VaultXToast.error(
            "Unable to save document."
        );

        return;
    }

    const savedDocument =
        await response.json();

    console.log(
        "Document saved:",
        savedDocument
    );

} catch (error) {

    console.error(
        "Document upload error:",
        error
    );

    VaultXToast.error(
        "Unable to connect to the server."
    );

    return;
}

            var newRow =
                document.createElement("tr");

            newRow.className =
                "document-row";

            newRow.setAttribute(
                "data-name",
                fullDocumentName.toLowerCase()
            );

            newRow.setAttribute(
                "data-type",
                fileType
            );

            newRow.setAttribute(
                "data-folder",
                folderValue
            );

            newRow.setAttribute(
                "data-size-bytes",
                fileSizeBytes
            );


            newRow.innerHTML = `

                <td>

                    <div class="document-name">

                        <div class="document-icon ${colourClass}">

                            <i class="${iconClass}"></i>

                        </div>

                        <div>

                            <strong>
                                ${escapeDocumentHtml(
                                    fullDocumentName
                                )}
                            </strong>

                            <span>
                                ${getDocumentLabel(
                                    fileType
                                )}
                            </span>

                        </div>

                    </div>

                </td>

                <td>

                    <span class="folder-badge">

                       ${escapeDocumentHtml(
    documentFolderName
)}

                    </span>

                </td>

                <td class="document-size">
                    ${escapeDocumentHtml(fileSize)}
                </td>

                <td>
                    ${getCurrentDate()}
                </td>

                <td>

                    <div class="document-actions">

                        <button
                            type="button"
                            class="action-button view-button"
                            title="View">

                            <i class="fa-regular fa-eye"></i>

                        </button>

                        <button
                            type="button"
                            class="action-button download-button"
                            title="Download">

                            <i class="fa-solid fa-download"></i>

                        </button>

                        <button
                            type="button"
                            class="action-button rename-button"
                            title="Rename">

                            <i class="fa-regular fa-pen-to-square"></i>

                        </button>

                        <button
                            type="button"
                            class="action-button delete-button"
                            title="Delete">

                            <i class="fa-regular fa-trash-can"></i>

                        </button>

                    </div>

                </td>
            `;


            documentTableBody.prepend(
                newRow
            );


            updateDocumentCount();

            uploadForm.reset();


            if (fileUploadText) {

                fileUploadText.innerText =
                    "Click here to select a file from your computer";
            }


            closeDocumentModal();

            filterDocuments();


            // Upload Notification

            addDocumentNotification(
                "Document Uploaded",
                fullDocumentName +
                " was uploaded successfully.",
                "document"
            );


            // Recent Activity

            addDocumentUploadActivity(
                fullDocumentName
            );


           VaultXToast.success(
    "Document uploaded successfully!"
);
        }
    );
}


// =================================
// CONVERT FILE SIZE
// =================================

function convertFileSize(bytes) {

    var size =
        Number(bytes) || 0;

    if (size < 1024) {

        return size + " Bytes";
    }

    if (
        size < 1024 * 1024
    ) {

        return (
            size / 1024
        ).toFixed(1) + " KB";
    }

    if (
        size < 1024 * 1024 * 1024
    ) {

        return (
            size /
            (1024 * 1024)
        ).toFixed(1) + " MB";
    }

    return (
        size /
        (1024 * 1024 * 1024)
    ).toFixed(1) + " GB";
}


// =================================
// CONVERT DISPLAY SIZE TO BYTES
// =================================

function convertDisplaySizeToBytes(
    sizeText
) {

    var cleanText =
        String(sizeText || "")
            .trim()
            .toUpperCase();

    var numericValue =
        parseFloat(cleanText);

    if (
        Number.isNaN(numericValue)
    ) {
        return 0;
    }


    if (
        cleanText.includes("GB")
    ) {
        return Math.round(
            numericValue *
            1024 *
            1024 *
            1024
        );
    }


    if (
        cleanText.includes("MB")
    ) {
        return Math.round(
            numericValue *
            1024 *
            1024
        );
    }


    if (
        cleanText.includes("KB")
    ) {
        return Math.round(
            numericValue *
            1024
        );
    }


    return Math.round(
        numericValue
    );
}


// =================================
// GET ROW SIZE BYTES
// =================================

function getDocumentRowSizeBytes(
    documentRow
) {

    if (!documentRow) {
        return 0;
    }


    var savedSizeBytes =
        Number(
            documentRow.getAttribute(
                "data-size-bytes"
            )
        );


    if (
        !Number.isNaN(savedSizeBytes) &&
        savedSizeBytes > 0
    ) {
        return savedSizeBytes;
    }


    var cells =
        documentRow.querySelectorAll(
            "td"
        );

    var sizeText =
        cells.length >= 3
            ? cells[2].textContent.trim()
            : "0";


    var calculatedBytes =
        convertDisplaySizeToBytes(
            sizeText
        );


    documentRow.setAttribute(
        "data-size-bytes",
        calculatedBytes
    );


    return calculatedBytes;
}


// =================================
// GET FILE TYPE
// =================================

function getFileType(extension) {

    if (extension === "pdf") {

        return "pdf";
    }

    if (
        extension === "doc" ||
        extension === "docx"
    ) {

        return "doc";
    }

    if (
        extension === "jpg" ||
        extension === "jpeg" ||
        extension === "png" ||
        extension === "gif" ||
        extension === "webp"
    ) {

        return "image";
    }

    return "other";
}


// =================================
// GET ICON
// =================================

function getDocumentIcon(fileType) {

    if (fileType === "pdf") {

        return "fa-regular fa-file-pdf";
    }

    if (fileType === "doc") {

        return "fa-regular fa-file-word";
    }

    if (fileType === "image") {

        return "fa-regular fa-file-image";
    }

    return "fa-regular fa-file-lines";
}


// =================================
// GET COLOUR
// =================================

function getDocumentColour(fileType) {

    if (fileType === "pdf") {

        return "pdf-document";
    }

    if (fileType === "doc") {

        return "word-document";
    }

    if (fileType === "image") {

        return "image-document";
    }

    return "word-document";
}


// =================================
// GET LABEL
// =================================

function getDocumentLabel(fileType) {

    if (fileType === "pdf") {

        return "PDF Document";
    }

    if (fileType === "doc") {

        return "Word Document";
    }

    if (fileType === "image") {

        return "Image File";
    }

    return "Other File";
}


// =================================
// GET FOLDER FILTER VALUE
// =================================

function getFolderFilterValue(folderName) {

    if (
        folderName ===
        "Personal Documents"
    ) {
        return "personal";
    }

    if (
        folderName ===
        "Education"
    ) {
        return "education";
    }

    if (
        folderName ===
        "Financial Records"
    ) {
        return "financial";
    }

    if (
        folderName ===
        "Identity Documents"
    ) {
        return "identity";
    }

    return "all";
}


// =================================
// CURRENT DATE
// =================================

function getCurrentDate() {

    var today =
        new Date();

    var day =
        today.getDate();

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
        months[
            today.getMonth()
        ];

    var year =
        today.getFullYear();

    return (
        day +
        " " +
        month +
        " " +
        year
    );
}


// =================================
// UPDATE DOCUMENT COUNT & STORAGE
// =================================

function updateDocumentCount() {

    var totalDocuments =
        document.getElementById(
            "totalDocuments"
        );

    var documentRows =
        document.querySelectorAll(
            ".document-row"
        );

    var documentCount =
        documentRows.length;

    var totalStorageBytes =
        0;


    documentRows.forEach(
        function (documentRow) {

            totalStorageBytes +=
                getDocumentRowSizeBytes(
                    documentRow
                );
        }
    );


    if (totalDocuments) {

        totalDocuments.innerText =
            documentCount;
    }


    if (
        window.VaultXDashboardStats &&
        typeof window.VaultXDashboardStats.set ===
        "function"
    ) {

        window.VaultXDashboardStats.set(
            "documents",
            documentCount
        );

        window.VaultXDashboardStats.set(
            "storageBytes",
            totalStorageBytes
        );
    }
}


// =================================
// SEARCH AND FILTER
// =================================

function filterDocuments() {

    var searchValue =
        documentSearch
            ? documentSearch.value
                .trim()
                .toLowerCase()
            : "";

    var selectedFolder =
        folderFilter
            ? folderFilter.value
            : "all";

    var selectedType =
        fileTypeFilter
            ? fileTypeFilter.value
            : "all";

    var documentRows =
        document.querySelectorAll(
            ".document-row"
        );

    var visibleCount =
        0;


    documentRows.forEach(
        function (row) {

            var documentName =
                row.getAttribute(
                    "data-name"
                ) || "";

            var documentFolder =
                row.getAttribute(
                    "data-folder"
                ) || "";

            var documentType =
                row.getAttribute(
                    "data-type"
                ) || "";

            var matchesSearch =
                documentName.includes(
                    searchValue
                );

            var matchesFolder =
                selectedFolder === "all" ||
                documentFolder ===
                selectedFolder;

            var matchesType =
                selectedType === "all" ||
                documentType ===
                selectedType;


            if (
                matchesSearch &&
                matchesFolder &&
                matchesType
            ) {

                row.style.display =
                    "table-row";

                visibleCount++;

            } else {

                row.style.display =
                    "none";
            }
        }
    );


    if (emptyDocumentMessage) {

        emptyDocumentMessage.style.display =
            visibleCount === 0
                ? "block"
                : "none";
    }
}


if (documentSearch) {

    documentSearch.addEventListener(
        "input",
        filterDocuments
    );
}


if (folderFilter) {

    folderFilter.addEventListener(
        "change",
        async function () {

            await loadDocumentsFromBackend(
                folderFilter.value
            );
        }
    );
}


if (fileTypeFilter) {

    fileTypeFilter.addEventListener(
        "change",
        filterDocuments
    );
}


// =================================
// DOCUMENT ACTIONS
// =================================

document.addEventListener(
    "click",
    function (event) {

        var actionButton =
            event.target.closest(
                ".action-button"
            );

        if (!actionButton) {
            return;
        }


        var documentRow =
            actionButton.closest(
                ".document-row"
            );

        if (!documentRow) {
            return;
        }


        var documentTitle =
            documentRow.querySelector(
                ".document-name strong"
            );

        if (!documentTitle) {
            return;
        }


        var currentDocumentName =
            documentTitle.innerText.trim();


        // =================================
        // VIEW
        // =================================

        if (
            actionButton.classList.contains(
                "view-button"
            )
        ) {

            addDocumentNotification(
                "Document Viewed",
                currentDocumentName +
                " was opened for preview.",
                "document"
            );

 VaultXToast.info(
    "Opening " +
    currentDocumentName
);

            return;
        }


        // =================================
        // DOWNLOAD
        // =================================

        if (
            actionButton.classList.contains(
                "download-button"
            )
        ) {

            addDocumentNotification(
                "Document Downloaded",
                currentDocumentName +
                " download was started.",
                "document"
            );

            VaultXToast.success(
    currentDocumentName +
    " download started."
);
            return;
        }


// =================================
// RENAME
// =================================

if (
    actionButton.classList.contains(
        "rename-button"
    )
) {

    selectedDocumentRow =
        documentRow;

    selectedDocumentTitle =
        documentTitle;

    renameDocumentInput.value =
        currentDocumentName;

    renameDocumentModal.classList.add(
        "show-modal"
    );

    document.body.style.overflow =
        "hidden";

    setTimeout(
        function () {

            renameDocumentInput.focus();
            renameDocumentInput.select();

        },
        100
    );

    return;
}


// =================================
// DELETE
// =================================

if (
    actionButton.classList.contains(
        "delete-button"
    )
) {

    selectedDeleteRow =
        documentRow;

    selectedDeleteName =
        currentDocumentName;

    if (deleteDocumentMessage) {

        deleteDocumentMessage.textContent =
            'Are you sure you want to delete "' +
            currentDocumentName +
            '"?';
    }

    if (deleteDocumentModal) {

        deleteDocumentModal.classList.add(
            "show-modal"
        );

        document.body.style.overflow =
            "hidden";
    }

    return;
}
    }
);

// =================================
// CLOSE RENAME MODAL
// =================================

function closeRenameModal() {

    if (!renameDocumentModal) {
        return;
    }

    renameDocumentModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "";

    if (renameDocumentInput) {

        renameDocumentInput.value =
            "";
    }

    selectedDocumentRow =
        null;

    selectedDocumentTitle =
        null;
}


// =================================
// CLOSE RENAME BUTTON
// =================================

if (closeRenameDocumentModal) {

    closeRenameDocumentModal.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeRenameModal();
        }
    );
}


// =================================
// CANCEL RENAME BUTTON
// =================================

if (cancelRenameDocumentButton) {

    cancelRenameDocumentButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeRenameModal();
        }
    );
}


// =================================
// CONFIRM RENAME BUTTON
// =================================

if (confirmRenameDocumentButton) {

    confirmRenameDocumentButton.addEventListener(
        "click",
       async function (event) {

            event.preventDefault();

            if (
                !selectedDocumentRow ||
                !selectedDocumentTitle ||
                !renameDocumentInput
            ) {
                return;
            }

            var oldDocumentName =
                selectedDocumentTitle
                    .textContent
                    .trim();

            var renamedDocument =
                renameDocumentInput
                    .value
                    .trim();


            if (renamedDocument === "") {

                VaultXToast.warning(
                    "Document name cannot be empty."
                );

                renameDocumentInput.focus();

                return;
            }
var documentId =
    selectedDocumentRow.getAttribute(
        "data-id"
    );

if (!documentId) {

    VaultXToast.error(
        "Document ID not found."
    );

    return;
}

           try {

    const response = await fetch(
        `${API_BASE_URL}/api/Document/${documentId}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                fileName: renamedDocument
            })
        }
    );

    if (response.status === 401) {

        localStorage.removeItem(
            "vaultxToken"
        );

        window.location.href =
            "login.html";

        return;
    }

    if (!response.ok) {

        const errorText =
            await response.text();

        console.error(
            "Rename failed:",
            errorText
        );

        VaultXToast.error(
            "Unable to rename document."
        );

        return;
    }

    const updatedDocument =
        await response.json();

    selectedDocumentTitle.textContent =
        updatedDocument.fileName;

    selectedDocumentRow.setAttribute(
        "data-name",
        updatedDocument.fileName.toLowerCase()
    );

    addDocumentNotification(
        "Document Renamed",
        oldDocumentName +
        " was renamed to " +
        updatedDocument.fileName +
        ".",
        "document"
    );

    VaultXToast.success(
        "Document renamed successfully!"
    );

    filterDocuments();
 
    closeRenameModal();

} catch (error) {

    console.error(
        "Rename error:",
        error
    );

    VaultXToast.error(
        "Unable to connect to the server."
    );
}
        }
    );
}


// =================================
// CLOSE WHEN CLICKING OUTSIDE
// =================================

if (renameDocumentModal) {

    renameDocumentModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                renameDocumentModal
            ) {

                closeRenameModal();
            }
        }
    );
}


// =================================
// CLOSE USING ESCAPE KEY
// =================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            renameDocumentModal &&
            renameDocumentModal.classList.contains(
                "show-modal"
            )
        ) {

            closeRenameModal();
        }
    }
);

// =================================
// CLOSE DELETE DOCUMENT MODAL
// =================================

function closeDeleteDocumentModal() {

    if (!deleteDocumentModal) {
        return;
    }

    deleteDocumentModal.classList.remove(
        "show-modal"
    );

    document.body.style.overflow =
        "";

    selectedDeleteRow =
        null;

    selectedDeleteName =
        "";
}


// =================================
// CANCEL DELETE DOCUMENT
// =================================

if (cancelDeleteDocumentButton) {

    cancelDeleteDocumentButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            closeDeleteDocumentModal();
        }
    );
}


// =================================
// CONFIRM DELETE DOCUMENT
// =================================

if (confirmDeleteDocumentButton) {

    confirmDeleteDocumentButton.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            if (!selectedDeleteRow) {
                return;
            }

            const documentId =
                selectedDeleteRow.getAttribute(
                    "data-id"
                );

            if (!documentId) {

                VaultXToast.error(
                    "Document ID not found."
                );

                return;
            }

            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/Document/${documentId}`,
                    {
                        method: "DELETE",

                        headers: {
                            "Authorization":
                                `Bearer ${token}`
                        }
                    }
                );

                if (response.status === 401) {

                    localStorage.removeItem(
                        "vaultxToken"
                    );

                    window.location.href =
                        "login.html";

                    return;
                }

                if (!response.ok) {

                    const errorText =
                        await response.text();

                    console.error(
                        "Delete document failed:",
                        errorText
                    );

                    VaultXToast.error(
                        "Unable to delete document."
                    );

                    return;
                }

                // Backend deletion succeeded
                selectedDeleteRow.remove();

                updateDocumentCount();

                filterDocuments();

                addDocumentNotification(
                    "Document Deleted",
                    selectedDeleteName +
                    " was deleted.",
                    "delete"
                );

                VaultXToast.success(
                    "Document deleted successfully!"
                );

                closeDeleteDocumentModal();

            } catch (error) {

                console.error(
                    "Delete document error:",
                    error
                );

                VaultXToast.error(
                    "Unable to connect to the server."
                );
            }
        }
    );
}

// =================================
// CLOSE DELETE MODAL OUTSIDE CLICK
// =================================

if (deleteDocumentModal) {

    deleteDocumentModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                deleteDocumentModal
            ) {

                closeDeleteDocumentModal();
            }
        }
    );
}
// =================================
// INITIAL UPDATE
// =================================

updateDocumentCount();

filterDocuments();
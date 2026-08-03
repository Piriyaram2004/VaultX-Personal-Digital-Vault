// =================================
// GET ELEMENTS
// =================================

var uploadModal = document.getElementById("uploadModal");
var openUploadModal = document.getElementById("openUploadModal");
var closeUploadModal = document.getElementById("closeUploadModal");
var cancelUploadButton = document.getElementById("cancelUploadButton");

var uploadForm = document.getElementById("uploadForm");
var documentTableBody = document.getElementById("documentTableBody");

var documentSearch = document.getElementById("documentSearch");
var folderFilter = document.getElementById("folderFilter");
var fileTypeFilter = document.getElementById("fileTypeFilter");

var emptyDocumentMessage =
    document.getElementById("emptyDocumentMessage");


// =================================
// OPEN MODAL
// =================================

if (openUploadModal) {
    openUploadModal.addEventListener("click", function () {
        uploadModal.classList.add("show-modal");
        document.body.style.overflow = "hidden";
    });
}


// =================================
// CLOSE MODAL
// =================================

function closeDocumentModal() {
    uploadModal.classList.remove("show-modal");
    document.body.style.overflow = "auto";
}

if (closeUploadModal) {
    closeUploadModal.addEventListener("click", closeDocumentModal);
}

if (cancelUploadButton) {
    cancelUploadButton.addEventListener("click", closeDocumentModal);
}


// Close modal when clicking outside

window.addEventListener("click", function (event) {
    if (event.target === uploadModal) {
        closeDocumentModal();
    }
});


// Close modal using Escape key

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeDocumentModal();
    }
});


// =================================
// SHOW SELECTED FILE NAME
// =================================

var documentFile = document.getElementById("documentFile");
var fileUploadText = document.querySelector(".file-upload-box p");

if (documentFile && fileUploadText) {
    documentFile.addEventListener("change", function () {

        if (documentFile.files.length > 0) {
            fileUploadText.innerText =
                "Selected: " + documentFile.files[0].name;
        } else {
            fileUploadText.innerText =
                "Click here to select a file from your computer";
        }

    });
}


// =================================
// UPLOAD DOCUMENT
// =================================

if (uploadForm) {
    uploadForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var documentName =
            document.getElementById("documentName").value.trim();

        var documentFolder =
            document.getElementById("documentFolder").value;

        if (documentFile.files.length === 0) {
            alert("Please choose a document.");
            return;
        }

        if (documentName === "") {
            alert("Please enter document name.");
            return;
        }

        if (documentFolder === "") {
            alert("Please select a folder.");
            return;
        }

        var selectedFile = documentFile.files[0];

        var fileName = selectedFile.name;

        var fileExtension =
            fileName.split(".").pop().toLowerCase();

        var fileSize =
            convertFileSize(selectedFile.size);

        var fileType =
            getFileType(fileExtension);

        var iconClass =
            getDocumentIcon(fileType);

        var colourClass =
            getDocumentColour(fileType);

        var folderValue =
            getFolderFilterValue(documentFolder);

        var newRow = document.createElement("tr");

        newRow.className = "document-row";

        newRow.setAttribute(
            "data-name",
            documentName.toLowerCase()
        );

        newRow.setAttribute(
            "data-type",
            fileType
        );

        newRow.setAttribute(
            "data-folder",
            folderValue
        );

        newRow.innerHTML = `
            <td>
                <div class="document-name">

                    <div class="document-icon ${colourClass}">
                        <i class="${iconClass}"></i>
                    </div>

                    <div>
                        <strong>${documentName}.${fileExtension}</strong>
                        <span>${getDocumentLabel(fileType)}</span>
                    </div>

                </div>
            </td>

            <td>
                <span class="folder-badge">
                    ${documentFolder}
                </span>
            </td>

            <td>${fileSize}</td>

            <td>${getCurrentDate()}</td>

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

        documentTableBody.prepend(newRow);

        updateDocumentCount();

        uploadForm.reset();

        fileUploadText.innerText =
            "Click here to select a file from your computer";

        closeDocumentModal();

        alert("Document uploaded successfully!");

    });
}


// =================================
// CONVERT FILE SIZE
// =================================

function convertFileSize(bytes) {

    if (bytes < 1024) {
        return bytes + " Bytes";
    }

    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(1) + " KB";
    }

    return (
        bytes / (1024 * 1024)
    ).toFixed(1) + " MB";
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
        extension === "png"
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

    if (folderName === "Personal Documents") {
        return "personal";
    }

    if (folderName === "Education") {
        return "education";
    }

    if (folderName === "Financial Records") {
        return "financial";
    }

    if (folderName === "Identity Documents") {
        return "identity";
    }

    return "all";
}


// =================================
// CURRENT DATE
// =================================

function getCurrentDate() {

    var today = new Date();

    var day = today.getDate();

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

    var month = months[today.getMonth()];
    var year = today.getFullYear();

    return day + " " + month + " " + year;
}


// =================================
// UPDATE DOCUMENT COUNT
// =================================

function updateDocumentCount() {

    var totalDocuments =
        document.getElementById("totalDocuments");

    var documentRows =
        document.querySelectorAll(".document-row");

    if (totalDocuments) {
        totalDocuments.innerText =
            documentRows.length;
    }
}


// =================================
// SEARCH AND FILTER
// =================================

function filterDocuments() {

    var searchValue =
        documentSearch.value.toLowerCase();

    var selectedFolder =
        folderFilter.value;

    var selectedType =
        fileTypeFilter.value;

    var documentRows =
        document.querySelectorAll(".document-row");

    var visibleCount = 0;

    documentRows.forEach(function (row) {

        var documentName =
            row.getAttribute("data-name");

        var documentFolder =
            row.getAttribute("data-folder");

        var documentType =
            row.getAttribute("data-type");

        var matchesSearch =
            documentName.includes(searchValue);

        var matchesFolder =
            selectedFolder === "all" ||
            documentFolder === selectedFolder;

        var matchesType =
            selectedType === "all" ||
            documentType === selectedType;

        if (
            matchesSearch &&
            matchesFolder &&
            matchesType
        ) {
            row.style.display = "table-row";
            visibleCount++;
        } else {
            row.style.display = "none";
        }

    });

    if (visibleCount === 0) {
        emptyDocumentMessage.style.display = "block";
    } else {
        emptyDocumentMessage.style.display = "none";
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
        filterDocuments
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

document.addEventListener("click", function (event) {

    var actionButton =
        event.target.closest(".action-button");

    if (!actionButton) {
        return;
    }

    var documentRow =
        actionButton.closest(".document-row");

    var documentTitle =
        documentRow.querySelector(
            ".document-name strong"
        );


    // View

    if (
        actionButton.classList.contains(
            "view-button"
        )
    ) {
        alert(
            "Previewing " +
            documentTitle.innerText
        );
    }


    // Download

    if (
        actionButton.classList.contains(
            "download-button"
        )
    ) {
        alert(
            documentTitle.innerText +
            " download started."
        );
    }


    // Rename

    if (
        actionButton.classList.contains(
            "rename-button"
        )
    ) {
        var currentName =
            documentTitle.innerText;

        var newName =
            prompt(
                "Enter new document name:",
                currentName
            );

        if (
            newName !== null &&
            newName.trim() !== ""
        ) {
            documentTitle.innerText =
                newName.trim();

            documentRow.setAttribute(
                "data-name",
                newName.toLowerCase()
            );

            alert("Document renamed successfully!");
        }
    }


    // Delete

    if (
        actionButton.classList.contains(
            "delete-button"
        )
    ) {
        var confirmDelete =
            confirm(
                "Are you sure you want to delete " +
                documentTitle.innerText +
                "?"
            );

        if (confirmDelete) {
            documentRow.remove();

            updateDocumentCount();

            filterDocuments();

            alert("Document deleted successfully!");
        }
    }

});
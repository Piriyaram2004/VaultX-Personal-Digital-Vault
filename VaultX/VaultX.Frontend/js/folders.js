// ==============================
// Get Elements
// ==============================

var folderModal = document.getElementById("folderModal");
var openFolderModal = document.getElementById("openFolderModal");
var closeFolderModal = document.getElementById("closeFolderModal");
var cancelFolderButton = document.getElementById("cancelFolderButton");

var folderForm = document.getElementById("folderForm");
var folderGrid = document.getElementById("folderGrid");

var folderSearch = document.getElementById("folderSearch");
var emptyFolderMessage = document.getElementById("emptyFolderMessage");


// ==============================
// Open Modal
// ==============================

if (openFolderModal) {

    openFolderModal.onclick = function () {

        folderModal.classList.add("show-modal");

    };

}


// ==============================
// Close Modal
// ==============================

function closeModal() {

    folderModal.classList.remove("show-modal");

}

if (closeFolderModal) {

    closeFolderModal.onclick = closeModal;

}

if (cancelFolderButton) {

    cancelFolderButton.onclick = closeModal;

}


// Close when clicking outside

window.onclick = function (event) {

    if (event.target == folderModal) {

        closeModal();

    }

};


// ==============================
// Create Folder
// ==============================

if (folderForm) {

    folderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var folderName =
            document.getElementById("folderName").value;

        var folderDescription =
            document.getElementById("folderDescription").value;

        if (folderName == "") {

            alert("Please enter folder name.");

            return;

        }

        // Create Card

        var folderCard = document.createElement("div");

        folderCard.className = "folder-card";

        folderCard.setAttribute(
            "data-name",
            folderName.toLowerCase()
        );

        folderCard.innerHTML = `

        <div class="folder-card-top">

            <div class="folder-icon-box purple-folder">

                <i class="fa-solid fa-folder"></i>

            </div>

            <button class="folder-menu-button">

                <i class="fa-solid fa-ellipsis-vertical"></i>

            </button>

        </div>

        <h3>${folderName}</h3>

        <p>0 files</p>

        <div class="folder-footer">

            <span>Just now</span>

            <button class="open-folder-button">

                Open

            </button>

        </div>

        `;

        folderGrid.prepend(folderCard);

        // Update Total

        var totalFolders =
            document.getElementById("totalFolders");

        totalFolders.innerText =
            folderGrid.children.length;

        // Reset Form

        folderForm.reset();

        closeModal();

        alert("Folder created successfully!");

    });

}


// ==============================
// Search Folder
// ==============================

if (folderSearch) {

    folderSearch.addEventListener("keyup", function () {

        var value =
            folderSearch.value.toLowerCase();

        var cards =
            document.querySelectorAll(".folder-card");

        var visible = 0;

        cards.forEach(function (card) {

            var folderName =
                card.getAttribute("data-name").toLowerCase();

            if (folderName.includes(value)) {

                card.style.display = "block";

                visible++;

            }

            else {

                card.style.display = "none";

            }

        });

        if (visible == 0) {

            emptyFolderMessage.style.display = "block";

        }

        else {

            emptyFolderMessage.style.display = "none";

        }

    });

}


// ==============================
// Open Folder
// ==============================

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("open-folder-button")) {

        alert("Folder page will open here.");

    }

});


// ==============================
// Sort Dropdown (Dummy)
// ==============================

var folderSort =
    document.getElementById("folderSort");

if (folderSort) {

    folderSort.addEventListener("change", function () {

        alert(
            "Sorting feature will be connected later."
        );

    });

}
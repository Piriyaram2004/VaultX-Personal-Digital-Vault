// Get menu button and sidebar
var menuButton = document.getElementById("menuButton");
var sidebar = document.querySelector(".sidebar");


// Open or close sidebar on mobile
if (menuButton && sidebar) {

    menuButton.addEventListener("click", function () {

        sidebar.classList.toggle("show-sidebar");

    });
}


// Close sidebar when a menu link is clicked
var menuLinks = document.querySelectorAll(".menu-link");

for (var i = 0; i < menuLinks.length; i++) {

    menuLinks[i].addEventListener("click", function () {

        if (window.innerWidth <= 800) {
            sidebar.classList.remove("show-sidebar");
        }

    });
}


// Notification button
var notificationButton = document.querySelector(".notification-button");

if (notificationButton) {

    notificationButton.addEventListener("click", function () {

        alert("You have no new notifications.");

    });
}


// New Folder button
var newFolderButton = document.querySelector(".primary-button");

if (newFolderButton) {

    newFolderButton.addEventListener("click", function () {

        window.location.href = "folders.html";

    });
}
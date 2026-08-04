// ===============================================
// VaultX - Common Toast Notification System
// toast.js
// ===============================================

document.addEventListener("DOMContentLoaded", function () {

    // ===============================================
    // Create Toast Container
    // ===============================================

    var toastContainer =
        document.getElementById(
            "vaultxToastContainer"
        );

    if (!toastContainer) {

        toastContainer =
            document.createElement("div");

        toastContainer.id =
            "vaultxToastContainer";

        toastContainer.className =
            "vaultx-toast-container";

        document.body.appendChild(
            toastContainer
        );
    }


    // ===============================================
    // Get Icon
    // ===============================================

    function getToastIcon(type) {

        if (type === "success") {
            return "fa-solid fa-circle-check";
        }

        if (type === "error") {
            return "fa-solid fa-circle-xmark";
        }

        if (type === "warning") {
            return "fa-solid fa-triangle-exclamation";
        }

        return "fa-solid fa-circle-info";
    }


    // ===============================================
    // Show Toast
    // ===============================================

    function showToast(
        message,
        type,
        duration
    ) {

        var toastType =
            type || "success";

        var toastDuration =
            Number(duration) || 3000;

        var toast =
            document.createElement("div");

        toast.className =
            "vaultx-toast " +
            "vaultx-toast-" +
            toastType;

        toast.innerHTML = `
            <div class="vaultx-toast-icon">

                <i class="${getToastIcon(
                    toastType
                )}"></i>

            </div>

            <div class="vaultx-toast-content">

                <strong>
                    ${
                        toastType === "success"
                            ? "Success"
                            : toastType === "error"
                            ? "Error"
                            : toastType === "warning"
                            ? "Warning"
                            : "Information"
                    }
                </strong>

                <span>
                    ${escapeToastHtml(message)}
                </span>

            </div>

            <button
                type="button"
                class="vaultx-toast-close"
                aria-label="Close notification">

                <i class="fa-solid fa-xmark"></i>

            </button>
        `;

        toastContainer.appendChild(
            toast
        );

        requestAnimationFrame(
            function () {

                toast.classList.add(
                    "show-toast"
                );
            }
        );


        var removeTimer =
            setTimeout(
                function () {

                    removeToast(toast);

                },
                toastDuration
            );


        var closeButton =
            toast.querySelector(
                ".vaultx-toast-close"
            );

        closeButton.addEventListener(
            "click",
            function () {

                clearTimeout(
                    removeTimer
                );

                removeToast(
                    toast
                );
            }
        );

        return toast;
    }


    // ===============================================
    // Remove Toast
    // ===============================================

    function removeToast(toast) {

        if (!toast) {
            return;
        }

        toast.classList.remove(
            "show-toast"
        );

        setTimeout(
            function () {

                toast.remove();

            },
            250
        );
    }


    // ===============================================
    // Protect HTML
    // ===============================================

    function escapeToastHtml(value) {

        var element =
            document.createElement("div");

        element.textContent =
            String(value || "");

        return element.innerHTML;
    }


    // ===============================================
    // Global Toast API
    // ===============================================

    window.VaultXToast = {

        show:
            showToast,

        success:
            function (
                message,
                duration
            ) {

                return showToast(
                    message,
                    "success",
                    duration
                );
            },

        error:
            function (
                message,
                duration
            ) {

                return showToast(
                    message,
                    "error",
                    duration
                );
            },

        warning:
            function (
                message,
                duration
            ) {

                return showToast(
                    message,
                    "warning",
                    duration
                );
            },

        info:
            function (
                message,
                duration
            ) {

                return showToast(
                    message,
                    "info",
                    duration
                );
            }
    };

});
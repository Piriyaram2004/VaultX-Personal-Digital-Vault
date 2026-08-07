// ======================================
// GET ELEMENTS
// ======================================

var forgotPasswordForm =
    document.getElementById(
        "forgotPasswordForm"
    );

var resetButton =
    document.getElementById(
        "resetButton"
    );


// ======================================
// FORGOT PASSWORD
// ======================================

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            var email =
                document
                    .getElementById(
                        "forgotEmail"
                    )
                    .value
                    .trim();

            if (email === "") {

                alert(
                    "Please enter your email address."
                );

                return;
            }


            // Email Validation

            var emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailPattern.test(email)
            ) {

                alert(
                    "Please enter a valid email address."
                );

                return;
            }


            // Loading

            resetButton.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Sending...

            `;

            resetButton.disabled =
                true;


            setTimeout(function () {

                alert(

                    "Password reset link has been sent to\n\n" +

                    email +

                    "\n\n(Demo Version)"

                );


                resetButton.innerHTML =
                    "Send Reset Link";

                resetButton.disabled =
                    false;


                window.location.href =
                    "login.html";

            }, 1800);

        }
    );

}
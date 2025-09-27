let email = document.querySelector("#email");
let password = document.querySelector("#password");
let myForm = document.querySelector("#myForm");
let error = document.querySelector(".error");

myForm.addEventListener("submit", function (dets) {
    dets.preventDefault();

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailAns = emailPattern.test(email.value);
    let passwordAns = passwordPattern.test(password.value);

    let finalcheck = true;

    if (!emailAns) {
        document.querySelector("#emailError").textContent = "Incorrecct Pattern";
        finalcheck = false;
    }

    if (!passwordAns) {
        document.querySelector("#passwordError").textContent = "Incorrecct Pattern";
        finalcheck = false;
    }

    if (finalcheck = true) {
        document.querySelector("#allCorrectMessage").textContent = "Everything Correct";
        document.querySelector("#allCorrectMessage").style.color = "GREEN";
    }

})
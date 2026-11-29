function registerUser(event) {

    event.preventDefault();

    // Get values from registration form
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Check password
    if (password != confirmPassword) {
        alert("Password does not match");
        return;
    }

    // Save user information
    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(email, JSON.stringify(user));

    alert("Registration Successful!");

    document.querySelectorAll("form")[1].reset();
}


// Login Function
function loginUser(event) {

    event.preventDefault();

    // Get email and password
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    // Find user information
    let data = localStorage.getItem(email);

    if (data == null) {
        alert("User not found");
        return;
    }

    let user = JSON.parse(data);

    // Check password
    if (user.password == password) {

        alert("Login Successful! Welcome " + user.name);

    } else {

        alert("Wrong Password");

    }
}
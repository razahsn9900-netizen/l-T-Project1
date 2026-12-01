function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password != confirmPassword) {
        alert("Password does not match");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(email, JSON.stringify(user));

    alert("Registration Successful!");

    document.querySelectorAll("form")[1].reset();
}



function loginUser(event) {

    event.preventDefault();

    
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

  
    let data = localStorage.getItem(email);

    if (data == null) {
        alert("User not found");
        return;
    }

    let user = JSON.parse(data);

   
    if (user.password == password) {

        alert("Login Successful! Welcome " + user.name);

    } else {

        alert("Wrong Password");

    }
}
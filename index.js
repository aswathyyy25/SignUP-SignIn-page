// SIGNUP PAGE

const signupForm = document.getElementById("signupForm");

if(signupForm){

document.getElementById("showPassword")
.addEventListener("change",function(){

document.getElementById("password").type =
this.checked ? "text" : "password";

document.getElementById("confirmPassword").type =
this.checked ? "text" : "password";

});

signupForm.addEventListener("submit",function(e){

e.preventDefault();

let fullname =
document.getElementById("fullname").value.trim();

let email =
document.getElementById("email").value.trim();

let phone =
document.getElementById("phone").value.trim();

let city =
document.getElementById("city").value.trim();

let password =
document.getElementById("password").value.trim();

let confirmPassword =
document.getElementById("confirmPassword").value.trim();

document.getElementById("nameError").textContent="";
document.getElementById("emailError").textContent="";
document.getElementById("phoneError").textContent="";
document.getElementById("cityError").textContent="";
document.getElementById("passwordError").textContent="";
document.getElementById("confirmError").textContent="";

let valid = true;

if(fullname===""){
document.getElementById("nameError").textContent =
"Full Name is required";
valid=false;
}

let emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email)){
document.getElementById("emailError").textContent =
"Enter valid email";
valid=false;
}

let phoneRegex =
/^\d{10}$/;

if(!phoneRegex.test(phone)){
document.getElementById("phoneError").textContent =
"Phone number must contain 10 digits";
valid=false;
}

let cityRegex =
/^[A-Za-z ]+$/;

if(!cityRegex.test(city)){
document.getElementById("cityError").textContent =
"City should contain only alphabets";
valid=false;
}

let passwordRegex =
/^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

if(!passwordRegex.test(password)){
document.getElementById("passwordError").textContent =
"Password must contain 8 characters, letters and numbers";
valid=false;
}

if(password!==confirmPassword){
document.getElementById("confirmError").textContent =
"Passwords do not match";
valid=false;
}

if(valid){

const user = {
fullname,
email,
phone,
city,
password
};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Registration Successful");

window.location.href =
"SignIn.html";

}

});

}

// SIGNIN PAGE

const signinForm =
document.getElementById("signinForm");

if(signinForm){

document.getElementById("showLoginPassword")
.addEventListener("change",function(){

document.getElementById("loginPassword").type =
this.checked ? "text" : "password";

});

signinForm.addEventListener("submit",function(e){

e.preventDefault();

let email =
document.getElementById("loginEmail").value.trim();

let password =
document.getElementById("loginPassword").value.trim();

let savedUser =
JSON.parse(localStorage.getItem("user"));

if(!savedUser){
alert("Please register first");
return;
}

if(
email===savedUser.email &&
password===savedUser.password
){

alert("Login Successful");

window.location.href =
"travelapp.html";

}
else{

alert("Invalid Email or Password");

}

});

}
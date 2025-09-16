// const container=document.querySelector('.container');
// const registerBtn=document.querySelector('.register-btn');
// const loginBtn=document.querySelector('.login-btn');

// registerBtn.addEventListener('click',()=>{
//     container.classList.add('active');
// })

// loginBtn.addEventListener('click',()=>{
//     container.classList.remove('active');
// })


// // logreg.js

// // Select forms
// const loginForm = document.querySelector(".form-box.login form");
// const registerForm = document.querySelector(".form-box.register form");

// // ✅ Validation for login
// loginForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     const username = loginForm.querySelector('input[type="text"]').value.trim();
//     const password = loginForm.querySelector('input[type="password"]').value.trim();

//     if (username === "") {
//         alert("Username is required");
//         return;
//     }

//     if (password === "") {
//         alert("Password is required");
//         return;
//     }

//         const passPattern =
//         /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     if (!passPattern.test(password)) {
//         alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character");
//         return;
//     }

//     alert("Login Successful 🎉");
//     registerForm.submit(); // continue submission
// });

// // ✅ Validation for registration
// registerForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     const username = registerForm.querySelector('input[type="text"]').value.trim();
//     const email = registerForm.querySelector('input[type="email"]').value.trim();
//     const password = registerForm.querySelector('input[type="password"]').value.trim();

//     // Username check
//     if (username.length < 3) {
//         alert("Username must be at least 3 characters long");
//         return;
//     }

//     // Email format check
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailPattern.test(email)) {
//         alert("Enter a valid email address");
//         return;
//     }

//     // Password validation
//     // At least 1 uppercase, 1 lowercase, 1 number, 1 special char, min 8 length
//     const passPattern =
//         /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     if (!passPattern.test(password)) {
//         alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character");
//         return;
//     }

//     alert("Registration Successful 🎉");
//     registerForm.submit(); // continue submission
// });


const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

// logreg.js

// Select forms
const loginForm = document.querySelector(".form-box.login form");
const registerForm = document.querySelector(".form-box.register form");

// ✅ Validation for login
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = loginForm.querySelector('input[type="text"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value.trim();

    if (username === "") {
        alert("Username is required");
        return;
    }

    if (password === "") {
        alert("Password is required");
        return;
    }

    const passPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passPattern.test(password)) {
        alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character");
        return;
    }

    // ✅ Redirect to home page after successful login
    alert("Login Successful 🎉 Redirecting...");
    window.location.href = "index.html"; // go to home page
});

// ✅ Validation for registration
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = registerForm.querySelector('input[type="text"]').value.trim();
    const email = registerForm.querySelector('input[type="email"]').value.trim();
    const password = registerForm.querySelector('input[type="password"]').value.trim();

    // Username check
    if (username.length < 3) {
        alert("Username must be at least 3 characters long");
        return;
    }

    // Email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    // Password validation
    const passPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passPattern.test(password)) {
        alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character");
        return;
    }

    alert("Registration Successful 🎉");
    // Optionally switch back to login form
    container.classList.remove('active');
});



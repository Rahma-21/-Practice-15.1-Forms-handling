// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code

// i need to do it in a function and the all erros show up
const iForm = document.getElementById("form");
const iname= document.getElementById("name");
const errorName = document.getElementById("name-error");
const iemail= document.getElementById("email");
const errorEmail= document.getElementById("email-error");
const ipassword = document.getElementById("password");
const errorPassword = document.getElementById("password-error");
const messgSuccess= document.getElementById("success");

iForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if(!iname.value.trim()) {
        errorName.textContent = "Name is required";
        messgSuccess.textContent='';
    }
    else if (iname.value.length < 2) {
        errorName.textContent = "Name is too short";
        messgSuccess.textContent='';
    }
    else if (!iemail.value.trim()){
        errorEmail.textContent = "Email is required";
        messgSuccess.textContent='';
    }
    else if (!iemail.value.includes("@") || !iemail.value.includes(".")){
        errorEmail.textContent = "Enter a valid email";
        messgSuccess.textContent='';
    }
    else if (!ipassword.value.trim()){
        errorPassword.textContent = "Password is required";
        messgSuccess.textContent ='';
    }
    else if (ipassword.value.length < 8){
        errorPassword.textContent = "Use at least 8 characters";
        messgSuccess.textContent='';
    }
    else {
        messgSuccess.textContent= `Welcome, ${iname.value.trim()}`;
         errorName.textContent = "";
         errorEmail.textContent = "";
         errorPassword.textContent = "";
         iForm.reset();
    }
})



   
   
   
    


   

    

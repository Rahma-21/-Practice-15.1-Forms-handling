// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code

const iForm = document.getElementById("form");
const iEmail = document.getElementById("email");
const mError = document.getElementById("error");
const mSuccess = document.getElementById("success");

iForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = iEmail.value.trim();
    
    if(!email){
        mError.textContent= "Email is required";
        mSuccess.textContent='';
    }
    else if (!email.includes("@") || !email.includes(".")){
         mError.textContent= "Enter a valid email";
         mSuccess.textContent='';
    }

    else {
        mSuccess.textContent = "Subscribed";
         mError.textContent='';
        iForm.reset();
    }

})

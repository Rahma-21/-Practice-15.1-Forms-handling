// Task 6: passwordLength (Medium)
// Check that the password is long enough.
//
// - Empty: "Password is required".
// - Shorter than 8 characters: "Use at least 8 characters".
// - Wrong password: add the class "invalid" to the input. Correct: remove it.
// - Correct: show "Password accepted" in #success.
//
// Expected result:
// "cat": red message and red input border.
// "sunflower1": only "Password accepted".

// your code
const iForm = document.getElementById("form");
const pass = document.getElementById("password");
const mError = document.getElementById("error");
const mSuccess = document.getElementById("success");

iForm.addEventListener("submit" , (e) => {
    e.preventDefault();
    if(!pass.value.trim()) {
        mError.textContent = "Password is required";
        pass.classList.add("invalid")
        mSuccess.textContent='';
    }
    else if (pass.value.length < 8 ){
        mError.textContent="Use at least 8 characters";
        pass.classList.add("invalid");
         mSuccess.textContent='';
         
    }
    else {
        mSuccess.textContent = "Password accepted";
        pass.classList.remove("invalid");
        mError.textContent='';
        iForm.reset();

    }
})
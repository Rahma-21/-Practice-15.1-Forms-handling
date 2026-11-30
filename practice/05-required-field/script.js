// Task 5: requiredField (Easy)
// Show an error or a success message.
//
// - Empty name: show "Name is required" in #error.
// - Filled name: show "Saved" in #success.
// - Only one of the two messages has text at a time.
//
// Expected result:
// Submit empty: red "Name is required".
// Type a name and submit: green "Saved", no error.

// your code
const iForm = document.getElementById("form");
const iname = document.getElementById("name");
const mError = document.getElementById("error");
const mSuccess = document.getElementById("success");

iForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const namef = iname.value.trim();
    if(!namef){
        mError.textContent = "Name is required";
        mSuccess.textContent = "";
    }
    else {
        mSuccess.textContent = "Saved";
        mError.textContent = "";
     
    }

})

    // if(namef){
    //        mError.textContent = "Name is required";
    //     mSuccess.textContent = "";
    // }
    // else {
    //     mSuccess.textContent = "Saved";
    //     mError.textContent = "";

       
     
    // }
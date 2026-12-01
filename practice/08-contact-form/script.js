// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const iForm = document.getElementById("form");
const iname= document.getElementById("name");
const errorName = document.getElementById("name-error");
const itext= document.getElementById("text");
const errorText= document.getElementById("message-error");
const messgSuccess= document.getElementById("success");


iForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
     if(!iname.value.trim()) {
        errorName.textContent = "Name is required";
        messgSuccess.textContent='';
    }
    else if (itext.value.length < 10) {
        errorText.textContent = "Message is too short";
        messgSuccess.textContent='';
    }

     else {
        messgSuccess.textContent= `Message sent`;
         errorName.textContent = "";
         errorText.textContent = "";
         iForm.reset();
    }

})
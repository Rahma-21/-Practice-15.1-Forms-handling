// Task 4: submitForm (Easy)
// Handle the form submit without a page reload.
//
// - Listen for "submit" on the form.
// - Call event.preventDefault().
// - Show "Thank you, " and the name.
//
// Expected result:
// Type "Sara" and press Enter: "Thank you, Sara".
// The page does not reload.

// your code
const inForm = document.getElementById("form");
const inName = document.getElementById("name");
const messg = document.getElementById("message");

inForm.addEventListener("submit" , (event) => {
    event.preventDefault();
    messg.textContent  = `Thank you, ${inName.value.trim()}`;

})
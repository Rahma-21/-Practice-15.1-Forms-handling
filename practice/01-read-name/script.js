// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".

// your code

const Fname = document.getElementById("name");
const btn = document.getElementById("greet");
const mess = document.getElementById("message");


btn.addEventListener("click" , (e) => {
    const inName = Fname.value.trim();
    mess.textContent = `Hello, ${inName}`;
    mess.style.color = "pink";
    mess.style.fontSize = "24px";
})
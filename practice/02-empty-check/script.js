// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code
const inName = document.querySelector("#name");
const btn = document.querySelector("#greet");
const mess = document.querySelector("#message");


btn.addEventListener("click" , () => {
    const fname = inName.value.trim();
    if(!fname) {
        mess.textContent = "Please type your name";
        mess.classList.add("error");
         mess.classList.remove("success");
        }
    else {
        mess.textContent = `Hello, ${fname}`;
        mess.classList.add("success");
        mess.classList.remove("error");
    }


})

// if(fname === " ")
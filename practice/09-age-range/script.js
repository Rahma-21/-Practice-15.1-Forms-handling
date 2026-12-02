// Task 9: ageRange (Medium)
// Only ages from 16 to 60 can join.
//
// - Empty: "Age is required".
// - Convert the value with Number().
// - Below 16 or above 60: "Age must be between 16 and 60".
// - Correct: show "Welcome" in #success.
//
// Expected result:
// 15: error. 16: "Welcome". 61: error.

// your code
const Form = document.getElementById("form");
const age = document.getElementById("age");
const error = document.getElementById("error");
const success = document.getElementById("success");

Form.addEventListener("submit", (e) => {
    e.preventDefault();

    if(Number(!age.value.trim())) {
        error.textContent="Age is required";
        success.textContent='';
    }
    else if (Number(age.value) <= 15 || Number(age.value) >= 61) {
        error.textContent="Age must be between 16 and 60";
        success.textContent='';
    }

    else{
        success.textContent="Welcome";
         error.textContent="";
        
    }
})
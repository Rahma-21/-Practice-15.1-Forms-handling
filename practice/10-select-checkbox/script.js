// Task 10: selectCheckbox (Medium)
// Validate a select and a checkbox.
//
// - No city chosen: "Choose a city" in #city-error.
// - Box not ticked: "Accept the terms" in #terms-error.
// - Both correct: show "Registered in " and the city value in #success.
//
// Expected result:
// Submit untouched: two errors.
// Choose Sohar, tick the box: "Registered in Sohar".

// your code
const Form = document.getElementById("form");
const city = document.getElementById("city");
const terms = document.getElementById("terms");
const cError = document.getElementById("city-error");
const tError = document.getElementById("terms-error");
const success = document.getElementById("success");


Form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    if(!city.value && !terms.checked) {
        cError.textContent ="Choose a city";
        success.textContent ="";
    }
    else if (!terms.checked){
        tError.textContent ="Accept the terms";
        success.textContent ="";
    }
    else {
        success.textContent ="Registered in";
        cError.textContent ="";
         tError.textContent ="";
    }
})
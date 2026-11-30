// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code
const firstNu = document.querySelector("#first");
const second = document.querySelector("#second");
const btn = document.getElementById("add");
const sumTotal = document.querySelector("#total");

btn.addEventListener("click" , () => {
    sumTotal.textContent = Number(firstNu.value) + Number(second.value);
})


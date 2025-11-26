let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let number = document.getElementById("number");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyBtn = document.getElementById("copyBtn");

sliderValue.textContent = inputSlider.value;

inputSlider.addEventListener("input", () => {
    sliderValue.textContent = inputSlider.value;
});

genBtn.addEventListener("click", () => {
    passBox.value = generatePassword();
    copyBtn.textContent = "content_copy"; // Reset icon after regeneration
});

let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numberChars = "0123456789";
let symbolChars = "@#$%^&*()_-+=<>?/{}~";

function generatePassword(){
    let length = inputSlider.value;
    let characters = "";
    let password = "";

    if(lowercase.checked) characters += lowerChars;
    if(uppercase.checked) characters += upperChars;
    if(number.checked) characters += numberChars;
    if(symbols.checked) characters += symbolChars;

    if(characters === ""){
        return "Select options!";
    }

    for(let i = 0; i < length; i++){
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return password;
}

copyBtn.addEventListener("click", () => {
    if(passBox.value !== "" && passBox.value !== "Select options!"){
        navigator.clipboard.writeText(passBox.value);
        copyBtn.textContent = "check"; // change icon to ✔
        copyBtn.style.color = "green";
        setTimeout(() => {
            copyBtn.textContent = "content_copy";
            copyBtn.style.color = "black";
        }, 2000);
    }
});

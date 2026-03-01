const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", 
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let password1 = document.getElementById('password1')
let password2 = document.getElementById('password2')

let btn = document.getElementById('generate-btn')



btn.addEventListener("click", function() {
    password1.textContent = ""
    password2.textContent = ""

    let passLength = document.getElementById('input')
    let length = passLength.value;  


    if (!length){
        alert("Add password length!")
    } else {
        for (let i = 0; i< length; i++) {
        password1.textContent += characters[Math.floor(Math.random()*characters.length)]
        password2.textContent += characters[Math.floor(Math.random()*characters.length)]
        }
    }
})  

password1.addEventListener("click", function() {
    let textToCopy = this.textContent;

    navigator.clipboard.writeText(textToCopy).then(() => {
        // Optional: Provide visual feedback to the user
        console.log('Text copied to clipboard successfully!');
        alert('Text copied: ' + textToCopy);
    })
})

password2.addEventListener("click", function() {
    let textToCopy = this.textContent;

    navigator.clipboard.writeText(textToCopy).then(() => {
        // Optional: Provide visual feedback to the user
        console.log('Text copied to clipboard successfully!');
        alert('Text copied: ' + textToCopy);
    })
})
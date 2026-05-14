
let usernameInput = document.getElementById("userName")
let ageInput = document.getElementById("age")
let hobbyInput = document.getElementById("hobby")
let submitButton = document.querySelector(".user-form button")
let greetingMessage = document.querySelector(".container .greeting-message")



function displayUserInfo() {

    let enteredUsername = usernameInput.value 
    let enteredAge = ageInput.value 
    let enteredHobby = hobbyInput.value

  
    let regxName = /^[a-zA-Z]{2,10}$/
    
    if (!regxName.test(enteredUsername) ) {
        usernameInput.style.outline = "1px solid red"
        
        return
     }else{
         usernameInput.style.outline = "1px solid #c7d2fe"
         
        
     }

     if ( enteredAge <= 8) {
        ageInput.style.outline = "1px solid red"
        return 
     }else{
          ageInput.style.outline = "1px solid #c7d2fe"
     }

     if (enteredHobby === "") {
             hobbyInput.style.outline = "1px solid red"
             return
     }else{
         hobbyInput.style.outline = "1px solid #c7d2fe"
     }



      greetingMessage.innerHTML = `
         Hello ${enteredUsername}! You are ${enteredAge} years old, and your favorite hobby is ${enteredHobby}.
         `
   

         greetingMessage.style.display = "block"

         setTimeout(()=>{
              greetingMessage.style.display = "none"
          } , 4000)

            usernameInput.value = ""
            ageInput.value = ""
            hobbyInput.value = ""

    

    console.log(enteredUsername, enteredAge, enteredHobby);
  

}

submitButton.addEventListener("click", (e) => {
    e.preventDefault()
    displayUserInfo()
})
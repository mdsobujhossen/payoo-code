document.getElementById("btn-login").addEventListener("click", function(){
    // step 1 get the mobile number
    const inputNumber = document.getElementById("number-input")
    const number = inputNumber.value
    console.log(number)
    // step 2 get the pin
    const pinInput = document.getElementById("pin-input")
    const pin = pinInput.value
    console.log(pin)
    // step 3 math the mobile number && pin 
    if(number == "01234567890" && pin == "1234"){
        alert("login successful")
        window.location.assign("/home.html")
    }else{
        alert("login failed")
    }

    // step 3.1 if true:::>> go to homepage 
    // step 3.1 if fale:::>> return
})
// common function

// machine get inertext from an input
function getInnerFromInput(inputID){
    const inputElements = document.getElementById(inputID)
    const inputInnereText = inputElements.innerText
    return inputInnereText
}
// machine get value from an input
function getValueFromInput(inputID){
    const inputElements = document.getElementById(inputID)
    const inputValue = inputElements.value
    return inputValue
}


// machine get balance 
function getbalance (){
    const balanceElements = document.getElementById("balance");
    const balance = balanceElements.innerText
    console.log(balance)
    return Number(balance)
}


//machine set balance
function setBalance (value){
    const newbalance = document.getElementById("balance").innerText = value
    return Number(newbalance)
} 


// machine hide all > show onli selected
function showOnly (id){
    // 1 hide all the option
    const addMoney = document.getElementById("add-money");
    addMoney.classList.add("hidden")
    const cahsout = document.getElementById("cahsout");
    cahsout.classList.add("hidden")

    // step two remove the hidden class for selected option
    const selected = document.getElementById(id)
    selected.classList.remove("hidden")

}
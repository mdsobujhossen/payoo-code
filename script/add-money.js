document.getElementById("add-money-btn").addEventListener("click", function(){
    // 1 get the bank
    const bank = getValueFromInput("add-money-bank")
    if(bank === "Select Bank"){
        alert("you didn't select any bank select a bank please")
        return 
    }
    console.log(bank)

    // 2 get account number
    const accountNumber = getValueFromInput("add-money-account-number")
    if(accountNumber.length != 11){
        alert("your account number is invalid")
    }
    console.log(accountNumber)
    
    // 3 get the add money ammount
    const addMoneyAmount = getValueFromInput("add-money-amount")
    if(addMoneyAmount <= 0){
        alert("add money amount too low to add")
        return
    }

    console.log(addMoneyAmount)
    // 4 get pin and verify
    const addMoneyPin = getValueFromInput("add-money-pin")
    if(addMoneyPin !== "1234"){
        alert("incorrect pin please correct pin")
        return
    }
    console.log(addMoneyPin)
    // 5 add new money with balanc
    const newbalance = getbalance() + Number(addMoneyAmount)
    console.log(newbalance)
    // 6 show new balance
    setBalance(newbalance)
    alert(`successfully added ${addMoneyAmount}taka from ${bank} at ${new Date()}`)
    const history = document.createElement("div")
    history.classList.add("transation")
    history.innerHTML = `
    successfully added ${addMoneyAmount}taka from ${bank} at ${new Date()}
    `
    const historyContainer = document.getElementById("history-container");
    historyContainer.append(history)
    
});

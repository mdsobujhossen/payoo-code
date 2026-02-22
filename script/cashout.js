document.getElementById("cashout-btn").addEventListener("click", function () {
    // 1 get the agent number 
    const cashoutNumberInput = document.getElementById("cashout-number")
    const cashoutNumber = cashoutNumberInput.value
    if (cashoutNumber.length != 11) {
        alert("invalid agent number")
        return
    }
    console.log(cashoutNumber)
    // 2 get the amount and
    const cashoutAmountInput = document.getElementById("amount-input");
    const cashoutAmount = cashoutAmountInput.value;
    console.log(cashoutAmount)
    // 3 get the current balance
    const currentbalance = getbalance()
    console.log(currentbalance)

    // 4 calculate the new balance
    const newbalance = Number(currentbalance) - Number(cashoutAmount)
    if (newbalance < 0) {
        alert("invalid amount")
        return
    }
    // 5 get the pin number and varify
    const pinInput = document.getElementById("cashout-pin");
    const pin = pinInput.value
    console.log(pin)
    if (pin === "1234") {
        alert("successfull")
        setBalance(newbalance)
        cashoutAmountInput.value = " "
        console.log(newbalance)
        const history = document.createElement("div")
        history.classList.add("transation")
        history.innerHTML = `
        successfully cashout ${cashoutAmount}taka to ${cashoutNumber} number at ${new Date()}
        `
        const historyContainer = document.getElementById("history-container");
        historyContainer.append(history)
    } else {
        alert("invalid pin")
        return
    }
    // 5.1 true:: show an alert and set balance
    // 5.2 false:: show an error alert and return
})
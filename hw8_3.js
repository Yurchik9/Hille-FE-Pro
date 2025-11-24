function askNumber() {
    let lastInput = null
    for (let i = 0; i < 10; i++) {
        const input = prompt("Enter num bigger then 100:")
        lastInput = input
        if (input === null || input.trim() === "" || isNaN(input)) {
            console.log("Last entered:", lastInput)
            return
        }
        const num = Number(input)
        lastInput = num
        if (num > 100) {
            console.log("User entered:", num)
            return
        }
    }
    console.log("Last entered:", lastInput)
}
askNumber()

async function main() {
    let statusText = document.querySelector('label')
    let inputAnswer = document.querySelector('input')
    let hintButton = document.querySelector('button')

    const bibleBooks = await fetch("./Databases/biblebooks.txt")
    const text = await bibleBooks.text()

    let currentBook = 1
   
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function getBibleBooksList() {
        let rawList = text.split(",")
        let bibleBooksList = {}

        for (let i = 0; i < rawList.length; i++) {
            if (i == 0) {
                bibleBooksList[i + 1] = rawList[i] // i + 1 so it matches the number of the books in the bible
            } else {
                bibleBooksList[i + 1] = rawList[i].slice(2)
            }
        }
        return bibleBooksList
    }

    async function flashBorder(item, color) {
        item.animate(
            [
                { borderColor: color },
                { borderColor: "rgb(82, 82, 82)" }
            ],
            { duration: 750, easing: "ease-in-out", fiil: "forwards" }
        );

    }
    
    function onGuessEntered(guess, answer) {
        let guessLower = guess.toLowerCase()
        let answerLower = answer.toLowerCase()

        if (guessLower == answerLower) {
            currentBook++
            statusText.textContent = answer + " is correct. Enter guess here"
            flashBorder(inputAnswer, "rgb(0, 255, 0)")
        } else {
            statusText.textContent = guess + " is incorrect. Enter guess here"
            flashBorder(inputAnswer, "rgb(255, 0, 0)")
        }
    }

    function onHintButtonPressed() {
        answer = bibleBooksList[currentBook]
        statusText.textContent = "Hint: begins with " + answer.slice(0, 1)
    }

    let bibleBooksList = getBibleBooksList()
    let gameActive = true;

    inputAnswer.addEventListener("keydown", function (e) {
        if (e.key == "Enter") {
            if (gameActive == true) {
                console.log(answer)
                guess = this.value
                answer = bibleBooksList[currentBook]
                onGuessEntered(guess, answer)
                this.value = ""
                if (currentBook >= 67) {
                    gameActive = false
                    statusText.textContent = "Nice!! You beat the game! Enter Y to play again"
                    hintButton.style.display = "none";
                }
            } else {
                response = this.value
                if (response.toUpperCase() === "Y") {
                    gameActive = true;
                    statusText.textContent = "Enter guess here"
                    currentBook = 1
                    hintButton.style.display = ""
                }
                this.value = ""
            }
        } 
    })

    hintButton.addEventListener("click", onHintButtonPressed)
    


}

main()

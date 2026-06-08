const question = document.querySelectorAll(".question")
const option = document.querySelectorAll(".option")
const input = document.querySelectorAll("input")
const label = document.querySelectorAll("label")
const button = document.getElementById("button")
const result = document.getElementById("resultText")

let score = 0;
let correctAnswerCount = 0;

const answers = ["A","C","B","A","D"]

option.forEach((opt)=>{
    opt.addEventListener("click",(e)=>{
        opt.querySelector("input").checked = true
    })
})

button.addEventListener("click",(e)=>{
    e.preventDefault()

    if (button.textContent == "Clear") {
        location.reload()
        return
    }
    console.log("Executed")

    question.forEach((qstion,index) => {
        const changedOption = qstion.querySelector("input:checked")
        if (changedOption !== null) {
            if (changedOption.value == answers[index]) {
                score+=20
                correctAnswerCount+=1
                changedOption.parentElement.style.backgroundColor = "lightgreen"
            } else {
                changedOption.parentElement.style.backgroundColor = "#ff4d4d"
                const trueInput = qstion.querySelector(`input[value="${answers[index]}"]`)
                trueInput.parentElement.style.backgroundColor = "lightgreen"
                console.log(trueInput)
            }
        } else {
            const correctAnswerInput = qstion.querySelector(`input[value="${answers[index]}"]`)
            
            correctAnswerInput.parentElement.style.backgroundColor = "lightgreen"
        }
    })

    button.textContent = "Clear"
    result.style.display = "block"

    if (correctAnswerCount == 5) {
        result.textContent = `Excellent! You answered all questions correctly! Your score: ${score}` 
        result.style.color = "green"
    } else if(correctAnswerCount == 4){
        result.textContent = `Good! You answered 4 out of 5 questions correctly! Your score: ${score}`
        result.style.color = "lightgreen"
    } else if(correctAnswerCount == 3){
        result.textContent = `Not bad! You answered 3 out of 5 questions correctly! Your score: ${score}`
        result.style.color = "orange"
    } else if(correctAnswerCount == 2){
        result.textContent = `Not good! You answered 2 out of 5 questions correctly! Your score: ${score}`
        result.style.color = "darkorange"
    } else if(correctAnswerCount == 1){
        result.textContent = `Bad! You answered 1 out of 5 questions correctly! Your score: ${score}`
        result.style.color = "red"
    } else {
        result.textContent = `Very Bad! You answered none of the questions correctly! Your score: ${score}`
        result.style.color = "black"
    }
})
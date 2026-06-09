let myText = document.getElementById('a')
console.log(myText)

function demo(){
    if(myText.textContent == "I am Learning JavaScript"){
        myText.textContent = "I want to learn React Js"
    }else{
        myText.textContent = "I am Learning JavaScript"
    }
    
}

let age = 11
if(age > 18){
    console.log("Please vote")
}else{
    console.error("You cannot vote")
}

let circle = document.querySelector('div')
console.log(circle)

function changeColor(){
    if(circle.style.background == 'black'){
        circle.style.background = 'yellow'
    }else if(circle.style.background == 'yellow') {
        circle.style.background = 'blue'
    } else if(circle.style.background == 'blue'){
        circle.style.background = 'green'
    }else{
        circle.style.background = 'black'
    }

}

// black --> yellow --> blue --> green --> black
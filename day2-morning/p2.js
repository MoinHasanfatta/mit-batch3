let emoji = document.querySelector('img')
console.log(emoji)

let b1 = document.querySelectorAll('button')[0]
console.log(b1)

let b2 = document.querySelectorAll('button')[1]
console.log(b2)

b1.addEventListener('dblclick',()=>{
    emoji.src = "happy.jpg"
})

b2.addEventListener('mouseover',()=>{
    emoji.src = "sad.jpg"
})
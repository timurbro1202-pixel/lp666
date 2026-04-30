let title = document.getElementById('title')

title.style.color = 'red'
title.textContent = 'Привет, мир!'


let li = document.createElement('li')

li.textContent = 'Купить хлеб'

document.getElementById('list').appendChild(li)


let btn = document.getElementById('btn')
let text = document.getElementById('text')

btn.addEventListener('click', function () {
  text.style.display = 'none'
})


let count = 0

let plus = document.getElementById('plus')
let num = document.getElementById('num')

plus.addEventListener('click', function () {
  count++
  num.textContent = count
})


let img = document.getElementById('img')
let change = document.getElementById('change')

change.addEventListener('click', function () {
  img.src = 'https://picsum.photos/300'
})
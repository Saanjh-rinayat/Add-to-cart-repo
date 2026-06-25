import{initializeApp} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
    
console.log(add(1,1))
const appSettings = {
    databaseURL:"https://playground-cf9f1-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
console.log(app)

const inputFieldEl = document.getElementById("input-field")
const addButtonEl = document.getElementById("add-button")

addButtonEl.addEventListener("click",function(){
    let inputValue = inputFieldEl.value 
    console.log(inputFieldEl.value)
})
// Initiate both teams score
let home = 0
let guest = 0

// Showing both teams score as 0
document.getElementById("home").textContent = home
document.getElementById("guest").textContent = guest

// Home Adder
function homeAddOne(){
  home += 1
  document.getElementById("home").textContent = home
}

function homeAddTwo(){
  home += 2
  document.getElementById("home").textContent = home
}

function homeAddThree(){
  home += 3
  document.getElementById("home").textContent = home
}

// Guest Adder
function guestAddOne(){
  guest += 1
  document.getElementById("guest").textContent = guest
}

function guestAddTwo(){
  guest += 2
  document.getElementById("guest").textContent = guest
}

function guestAddThree(){
  guest += 3
  document.getElementById("guest").textContent = guest
}



function reset(){
  home = 0
  guest = 0
  document.getElementById("home").textContent = 0
  document.getElementById("guest").textContent = 0
}
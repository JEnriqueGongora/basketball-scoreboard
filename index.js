//get home buttons
const homeBtnAdd1 = document.getElementById("btn-add-home-1")
const homeBtnAdd2 = document.getElementById("btn-add-home-2")
const homeBtnAdd3 = document.getElementById("btn-add-home-3")
const homeBtnSub1 = document.getElementById("btn-sub-home-1")
const homeBtnSub2 = document.getElementById("btn-sub-home-2")
const homeBtnSub3 = document.getElementById("btn-sub-home-3")
//get guest buttons
const guestBtnAdd1 = document.getElementById("btn-add-guest-1")
const guestBtnAdd2 = document.getElementById("btn-add-guest-2")
const guestBtnAdd3 = document.getElementById("btn-add-guest-3")
const guestBtnSub1 = document.getElementById("btn-sub-guest-1")
const guestBtnSub2 = document.getElementById("btn-sub-guest-2")
const guestBtnSub3 = document.getElementById("btn-sub-guest-3")
//get new game button 
const newGameBtn = document.getElementById("new-game-btn")
//object 
const gamePoints = {
    home: {
        score: 0,
        element: document.getElementById("home-score"),
        teamName: document.getElementById("home-name")
        }, 
    guest: {
        score: 0,
        element: document.getElementById("guest-score"),
        teamName: document.getElementById("guest-name")
    }
}
//updating points function
function updatePoints(num, team) {
    const selectedTeam = gamePoints[team]
    
    selectedTeam.score += num
    selectedTeam.element.textContent = selectedTeam.score
    
    winningScore()
}
//new game function
function newGame() {
    const selectedTeam = gamePoints
    selectedTeam.home.score = 0
    selectedTeam.guest.score = 0
    selectedTeam.home.element.textContent = 0
    selectedTeam.guest.element.textContent = 0
    
    winningScore()
}

function winningScore() {
    if (gamePoints.home.score > gamePoints.guest.score) {
        gamePoints.home.element.classList.add('winning-score')
        gamePoints.guest.element.classList.remove('winning-score')
        
        gamePoints.home.teamName.classList.add('winning-score')
        gamePoints.guest.teamName.classList.remove('winning-score')
    }
    
    else if (gamePoints.home.score < gamePoints.guest.score) {
        gamePoints.guest.element.classList.add('winning-score')
        gamePoints.home.element.classList.remove('winning-score')
        
        gamePoints.home.teamName.classList.remove('winning-score')
        gamePoints.guest.teamName.classList.add('winning-score')
    }
    
    else {
        gamePoints.home.element.classList.remove('winning-score')
        gamePoints.guest.element.classList.remove('winning-score')
        
        gamePoints.home.teamName.classList.remove('winning-score')
        gamePoints.guest.teamName.classList.remove('winning-score')
    }
}
//home buttons functionality
homeBtnAdd1.addEventListener('click', function() {
    updatePoints(1, 'home')
})
homeBtnAdd2.addEventListener('click', function() {
    updatePoints(2, 'home')
})
homeBtnAdd3.addEventListener('click', function() {
    updatePoints(3, 'home')
})
homeBtnSub1.addEventListener('click', function() {
    updatePoints(-1, 'home')
})
homeBtnSub2.addEventListener('click', function() {
    updatePoints(-2, 'home')
})
homeBtnSub3.addEventListener('click', function() {
    updatePoints(-3, 'home')
})
//guest buttons functionality
guestBtnAdd1.addEventListener('click', function() {
    updatePoints(1, 'guest')
})
guestBtnAdd2.addEventListener('click', function() {
    updatePoints(2, 'guest')
})
guestBtnAdd3.addEventListener('click', function() {
    updatePoints(3, 'guest')
})
guestBtnSub1.addEventListener('click', function() {
    updatePoints(-1, 'guest')
})
guestBtnSub2.addEventListener('click', function() {
    updatePoints(-2, 'guest')
})
guestBtnSub3.addEventListener('click', function() {
    updatePoints(-3, 'guest')
})
// new game functionality
newGameBtn.addEventListener('click', newGame)
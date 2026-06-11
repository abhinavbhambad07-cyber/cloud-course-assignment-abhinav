function openFeatures(){
    var allElems = document.querySelectorAll('.elem')
var fullElemsPage = document.querySelectorAll('.fullElem')
var fullElemsPageBackBtn = document.querySelectorAll('.fullElem .back')

allElems.forEach(function(elem){
    elem.addEventListener('click',function(){
        fullElemsPage[elem.id].style.display = 'block'
    })
})
    fullElemsPageBackBtn.forEach(function(back){
    back.addEventListener('click',function(){
    fullElemsPage[back.id].style.display = 'none'
})

})
}
openFeatures()


                                                                                                                              
function todolist (){
        var currentTask = []    
        if (localStorage.getItem('currentTask')){
           currentTask = JSON.parse(localStorage.getItem('currentTask'))
        }
        else{
            console.log('task list is empty')
        }
function  renderTask(){
   
    var allTask =document.querySelector('.allTask')
var sum = ''

currentTask.forEach(function(elem,idx){
sum = sum + `  <div class="task">
                    <h5>${elem.task} <span class=${elem.imp}> imp  </span></h5>
                    <button id ="${idx}">Mark as Completed</button>
                </div>`

})
allTask.innerHTML = sum
 localStorage.setItem('currentTask',JSON.stringify(currentTask))

        document.querySelectorAll('.task button').forEach(function(btn){
        btn.addEventListener('click',function(){
            currentTask.splice(btn.id,1)
            renderTask()
        
        })

    })
}
renderTask()
let form = document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailsInput = document.querySelector('.addTask form textarea')
let taskCheckbox = document.querySelector('.addTask form #check')

form.addEventListener('submit',function(e){
    e.preventDefault()
    currentTask.push(
        {
            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskCheckbox.checked
        }
    )
    
     taskInput.value = ''
        taskDetailsInput.value = ''
        taskCheckbox.checked = false
    renderTask()

    taskCheckbox.checked = false
    taskInput.value = ''
    taskDetailsInput.value = ''

})


}
todolist()
function dailyPlanner() {
    var dayPlanner = document.querySelector('.day-planner')

    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}

    var hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)


    var wholeDaySum = ''
    hours.forEach(function (elem, idx) {

        var savedData = dayPlanData[idx] || ''

        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
    <p>${elem}</p>
    <input id=${idx} type="text" placeholder="..." value=${savedData}>
</div>`
    })

    dayPlanner.innerHTML = wholeDaySum


    var dayPlannerInput = document.querySelectorAll('.day-planner input')

    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            console.log('hello');
            dayPlanData[elem.id] = elem.value

            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
        })
    })
}

dailyPlanner()
function pomodoroTimer() {


    let timer = document.querySelector('.pomo-timer h1')
    var startBtn = document.querySelector('.pomo-timer .start-timer')
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
    var resetBtn = document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector('.pomodoro-fullpage .session')
    var isWorkSession = true

    let totalSeconds = 25 * 60
    let timerInterval = null

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`
    }

    function startTimer() {
        clearInterval(timerInterval)

        if (isWorkSession) {

            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = 'blue'
                    totalSeconds = 5 * 60
                }
            }, 1000)
        } else {


            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'green'
                    totalSeconds = 25 * 60
                }
            }, 1000)
        }

    }

    function pauseTimer() {
        clearInterval(timerInterval)
    }
    function resetTimer() {
        totalSeconds = 25 * 60
        clearInterval(timerInterval)
        updateTimer()

    }
    startBtn.addEventListener('click', startTimer)
    pauseBtn.addEventListener('click', pauseTimer)
    resetBtn.addEventListener('click', resetTimer)



}

pomodoroTimer()


var apiKey = '3385ec0ffc5c433fa0a31403261502'
var city = 'Mumbai'
var header1Time = document.querySelector('.header1 h1')
var header1Date = document.querySelector('.header1 h2')
var header2Temp = document.querySelector('.header2 h2')
var header2Condition = document.querySelector('.header2 h4')
var Precipitation = document.querySelector('.header2 .Precipitation')
var Humidity = document.querySelector('.header2 .Humidity')
var Wind = document.querySelector('.header2 .Wind')



async function weatherAPICall(){
    var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
    var data = await response.json()
        console.log(data.current)
        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `Condition:${data.current.condition.text}`
        Precipitation.innerHTML = `Precipitation:${data.current.heatindex_c}`
        Humidity.innerHTML = `Humidity: ${data.current.humidity}`
        Wind.innerHTML = ` Wind: ${data.current.wind_kph}km/h`
}
weatherAPICall()

function timeDate(){
    const totalDaysOfWeek = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const monthsNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var date = new Date()
    var dayofWeek = totalDaysOfWeek[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var seconds =  date.getSeconds()
    var tarik = date.getDate()
    var month = monthsNames[date.getMonth()] 
    var year = date.getFullYear()

    header1Date.innerHTML = `${tarik} ${month},${year}`

    if(hours>12){
        header1Time.innerHTML = `${dayofWeek},${String(hours-12).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`
    }else{
        header1Time.innerHTML = `${dayofWeek},${String(hours).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} AM`
    }

} 
setInterval(() => {
    timeDate()
}, 1000);



function motivationalQuote() {
    const motivationQuoteContent = document.querySelector('.motivation-2 h1');
    const motivationAuthor = document.querySelector('.motivation-3 h2');

    async function fetchQuote() {
        try {
            const response = await fetch("https://api.quotable.io/random");
            const data = await response.json();

            motivationQuoteContent.textContent = `"${data.content}"`;
            motivationAuthor.textContent = `— ${data.author}`;
        } catch (error) {
            motivationQuoteContent.textContent =
                "Stay consistent. Great things take time.";
            motivationAuthor.textContent = "— Unknown";
        }
    }

    fetchQuote();
}

motivationalQuote();



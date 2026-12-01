// TAB SWITCHING HANDLER 
const buttons = document.querySelectorAll(".changeTab")
const containers = document.querySelectorAll(".container")
buttons.forEach((butt) => {
	butt.addEventListener("click", (pressedButton) => {
		let currentID = butt.getAttribute("data-target");
		containers.forEach((currentContainer) => {
			let currentCID = currentContainer.id;
			if (currentCID === currentID) {
				currentContainer.classList.add("visible");
			} else {
				currentContainer.classList.remove("visible")
			}
		})
		//the parameter is only being used for this
		if (!pressedButton.target.classList.contains("active")) {
			buttons.forEach((cb) => {
				cb.classList.remove("active");
			})
			pressedButton.target.classList.add("active");
		} else {
			pressedButton.target.classList.add("active");
		}
	});
});

// CLOCK HANDLER 
const clockTime = document.getElementById("clockTime")
const timezonesElement = document.getElementById("timezones")
let timezones
const loop = setInterval(() => {
	if (timezonesElement.value === "") {
		timezones = Intl.DateTimeFormat().resolvedOptions().timeZone
	} else {
		timezones = timezonesElement.value
	}
	const currentTime = new Date();
	const formatDate = new Intl.DateTimeFormat('pt-Br', {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
		timeZone: timezones
	}).format(currentTime);
	clockTime.innerText = formatDate;
},1000);

//TIMER HANDLER
const timerInput = document.querySelectorAll(".timerInput");
const ti2 = document.querySelectorAll(".ti2");
//prevents wrong inputs by the user
//obs: ti2 is only there so the user can input 99 hours instead of only 59
ti2.forEach((current) => {
	current.addEventListener("focus", () => {
		current.select();
	})
	current.addEventListener("input", () => {
		let digits = current.value.replace(/\D/g, "")
		if (digits !== "" && Number(digits)>59) {
			digits = "59";
		}
		current.value = digits
	});
	current.addEventListener("blur", () => {
		if (current.value.length === 1 ) {
			current.value = "0" + current.value
		}
	});
});

//handles the timer
const timerStartButton = document.getElementById("timerStartButton");
const timerH = document.getElementById("timerH");
const timerM = document.getElementById("timerM");
const timerS = document.getElementById("timerS");
let isTimerActive = false;
let timerLoopHandler;
timerStartButton.addEventListener("click", () => {
	//Integers of each input
	let timerSNumber = Number(timerS.value);
	let timerMNumber = Number(timerM.value);
	let timerHNumber = Number(timerH.value);
	if (isTimerActive === false) {
		//
		isTimerActive = !isTimerActive
		//makes so the user cant mess with the input during the countdown
		timerInput.forEach((cti) => {
			cti.disabled = !cti.disabled;
		});
		//
		timerStartButton.innerText = "STOP"
		//
		timerLoopHandler = setInterval(() => {
			//Seconds handler
			if (timerSNumber === 0) {
				//Minutes handler
				if (timerMNumber === 0) {
					//Hours handler
					if (timerHNumber != 0) {
						timerHNumber--;
						timerMNumber = 59;
						timerSNumber = 59;
						timerH.value = String(timerHNumber).padStart(2,"0");
						timerM.value = String(timerMNumber).padStart(2,"0");
						timerS.value = String(timerSNumber).padStart(2,"0");
						return;
					}
				} else {
					timerMNumber--;
					timerSNumber = 59;
					timerM.value = String(timerMNumber).padStart(2,"0");
					timerS.value = String(timerSNumber).padStart(2,"0");
					return;
				}
				timerS.value = String(timerSNumber).padStart(2,"0");
				isTimerActive = !isTimerActive
				timerStopper();
				soundHandler();
				return;
			}
			timerSNumber--;
			timerS.value = String(timerSNumber).padStart(2,"0");
		},1000);
	} else {
		timerStopper();
		isTimerActive = !isTimerActive
		timerStartButton.innerText = "START"
	}
});
//handles forced stopping
function timerStopper() {
	clearInterval(timerLoopHandler)
	//handles input activation/deactivation
	timerInput.forEach((currentTimerInput) => {
		currentTimerInput.disabled = !currentTimerInput.disabled;
	});
	//button text handler
	timerStartButton.innerText = "START"
}
//Adds time to the timer
const timeButtons = document.querySelectorAll(".timerAdd");
timeButtons.forEach((timeButt) => {
	timeButt.addEventListener("click", () => {
		let buttonValue = Number(timeButt.value);
		//Integers of each input
		let timerSAdder = Number(timerS.value);
		let timerMAdder = Number(timerM.value);
		let timerHAdder = Number(timerH.value);
		//
		let secondsToAdd = buttonValue + timerSAdder;
		//
		if (secondsToAdd > 59) {
			//how many minutes fit in the amount of seconds
			let minutesInSeconds = (secondsToAdd/60);
			//rounds minutes down
			timerMAdder = Math.floor(timerMAdder + minutesInSeconds);
			//seconds that remain 
			secondsToAdd =+ secondsToAdd % 60;
		}
		//same thing, but for hours
		if (timerMAdder > 59) {
			let hoursInMinutes = (timerMAdder/60);
			timerHAdder = Math.floor(timerHAdder + hoursInMinutes);
			timerMAdder =+ timerMAdder % 60;
		}
		timerH.value = String(timerHAdder).padStart(2,"0");
		timerM.value = String(timerMAdder).padStart(2,"0");
		timerS.value = String(secondsToAdd).padStart(2,"0");
	});
})
//timer reset
const timerResetButton = document.getElementById("timerResetButton");
timerResetButton.addEventListener("click", () => {
	isTimerActive = !isTimerActive
	timerStopper();
	timerH.value = "00"
	timerM.value = "00"
	timerS.value = "00"
});
//STOPWATCH HANDLER
//elements
const swStart = document.getElementById("swStart");
const swMin = document.getElementById("swMin");
const swSec = document.getElementById("swSec");
const swMil = document.getElementById("swMil");
//
let isStopwatchActive = false;
let stopwatchLoopHandler;
let startTime = 0;
let timePassed = 0; //the time that passed since the activation of the stopwatch
swStart.addEventListener("click", () => {
	if (isStopwatchActive === false) {
		isStopwatchActive = !isStopwatchActive;
		startTime = Date.now() - timePassed;
		stopwatchLoopHandler = setInterval(() => {
			timePassed = Date.now() - startTime;
			swMin.innerText = String(Math.floor(((timePassed/1000)/60)%60)).padStart(2,"0")
			swSec.innerText = String(Math.floor((timePassed/1000)%60)).padStart(2,"0")
			swMil.innerText = String(Math.floor((timePassed%1000))).padStart(3,"0")
		}, 10);
		swStart.innerText = "STOP"
	} else {
		isStopwatchActive = !isStopwatchActive;
		clearInterval(stopwatchLoopHandler)
		swStart.innerText = "START"
	}
});
//stopwatch reset handler
const swReset = document.getElementById("swReset");
swReset.addEventListener("click", () => {
	if (isStopwatchActive === true) {
		isStopwatchActive = !isStopwatchActive
		clearInterval(stopwatchLoopHandler);
		swStart.innerText = "START"
	}
	resetHelper();
	childrenRemoval();
});
function resetHelper() {
	startTime = 0;
	timePassed = 0;
	swMin.innerText = "00"
	swSec.innerText = "00"
	swMil.innerText = "000"
}
function childrenRemoval() {
	const lapsChild = document.querySelectorAll(".lapClass");
	lapsChild.forEach ((lapRemoved) => {
		lapContainer.removeChild(lapRemoved);
	});
}
//lap handler
const lap = document.getElementById("lap");
const lapContainer = document.getElementById("lapContainer");
lap.addEventListener("click", () => {
	const newLap = document.createElement("h1");
	newLap.classList.add("lapClass");
	newLap.textContent = swMin.innerText + ":" + swSec.innerText + ":" + swMil.innerText
	lapContainer.prepend(newLap);
	lapContainer.scrollTop = 0;
})

//SOUNDS
const alarmSound = new Audio("assets/sounds/sound.mp3");
function soundHandler() {
	alarmSound.play().then(() => {
		setTimeout(() => {
			alarmSound.pause();
			alarmSound.currentTime = 0;
		}, 1500);
	}).catch((error) => {
		console.log("Something went wrong:", error)
	});
}
import { useState, useRef } from "react";
import ResultModal from "./ResultModal.jsx";
//let timer;
export default function TimerChallenge({ title, targetTime }) {
	// const [timerStarted, setTimerStarted] = useState(false);
	// const [timerExpired, setTimerExpired] = useState(false);
	const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
	const timer = useRef();
	const dialog = useRef();

	const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

	if (timeRemaining <= 0) {
		clearInterval(timer.current); 
		dialog.current.showModal();
	}

	function handleReset() {
		setTimeRemaining(targetTime * 1000);
	}

	function handleStart() {
		timer.current = setInterval(() => {
			setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
		}, 10);
	}
	function handleStop() {
		clearInterval(timer.current);
		dialog.current.showModal();
	}
	return (
		<>
			<ResultModal
				ref={dialog}
				remainingTime={timeRemaining}
				targetTime={targetTime}
				onReset={handleReset}
			></ResultModal>

			<section className="challenge">
				<h2>{title}</h2>
				<p className="challenge-time">
					{targetTime} second{targetTime > 1 ? "s" : ""}
				</p>
				<p>
					<button onClick={timerIsActive ? handleStop : handleStart}>
						{timerIsActive ? "Stop" : "Start"} Challenge
					</button>
				</p>
				<p className={timerIsActive ? "active" : undefined}>
					{timerIsActive ? "Time is running..." : "Timer inactive"}
				</p>
			</section>
		</>
	);
}

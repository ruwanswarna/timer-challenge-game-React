import { useState, useRef } from "react";
export default function Player() {
	const playerNameFinal = useRef();
	const [playerName, setPlayerName] = useState("");
	function handleClick() {
		setPlayerName(playerNameFinal.current.value);
	}

	return (
		<section id="player">
			<h2>Welcome {playerName || "unknown entity"}</h2>
			<p>
				<input ref={playerNameFinal} type="text" />
				<button onClick={handleClick}>Set Name</button>
			</p>
		</section>
	);
}

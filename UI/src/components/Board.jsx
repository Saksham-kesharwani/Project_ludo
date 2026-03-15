import GameBoard from "./GameBoard.jsx";
import DiceContainer from "./diceContainer.jsx";
import Dice from "./dice.jsx";
import Arrow from "./Arrow.jsx";
import { COLORS } from "./boardData.js";
import { useRef, useState } from "react";
import { socket } from "../socket.js";
import { useGameSocket } from "../hooks/useGameSocket.js";

const Board = () => {
  const playerId = useRef(localStorage.getItem("playerId"));
  const roomId = useRef();
  const [playerColor, setPlayerColor] = useState("")
  const playerColorRef = useRef();
  const diceResult = useRef();
  const [playerMap, setPlayerMap] = useState({});
  const [isDiceLocked, setIsDiceLocked] = useState(false);
  const [diceRotation, setDiceRotation] = useState({ red: {}, blue: {}, green: {}, yellow: {} });
  const [currentTurn, setCurrentTurn] = useState("");

  function HandleDiceClick() {
    if (!isDiceLocked && currentTurn == playerColor) {
      socket.emit("getDiceNumber", { color: playerColor, roomCode: roomId.current, playerId: playerId.current });
      setIsDiceLocked(true);
    }
  }

  useGameSocket(socket, {
    onSetUp: ({ colors, roomCode }) => {
      setPlayerMap(colors);
      roomId.current = roomCode;
    },

    onSetUserColor: ({ color }) => {
      setPlayerColor(color);
      playerColorRef.current = color;
    },

    rotateDice: ({ color, diceData }) => {
      setDiceRotation(prev => ({
        ...prev,
        [color]: { rotateX: `${diceData[0]}deg`, rotateY: `${diceData[1]}deg` }
      }))
      diceResult.current = diceData[2];
    },

    changeTurn: ({ color }) => {
      setCurrentTurn(color);
      if (color == playerColorRef.current) {
        setIsDiceLocked(false);
      }
    },

    onChangeLockDiceState: (value) => {
      setIsDiceLocked(value);
    }
  })

  return (
    <div className="board">

      {COLORS.map(color =>
        <DiceContainer
          key={color}
          color={color}>
          {(playerMap[color]) && <>
            <Dice onclick={() => { HandleDiceClick(); }} rollAngle={diceRotation[color]} />
            {(playerColor == color && currentTurn == color && !isDiceLocked) && <Arrow color={color} />}
          </>}
        </DiceContainer>
      )}
      <GameBoard
        currentTurn={currentTurn}
        playerColor={playerColorRef.current}
        playerMap={playerMap}
        isDiceLocked={isDiceLocked}
        playerId={playerId.current}
        diceResult={diceResult.current}
        roomCode={roomId.current} />
    </div>
  );
};

export default Board;
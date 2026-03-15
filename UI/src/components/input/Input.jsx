import { useState } from "react";
import { socket } from "../../socket.js";
import { useRoomSocket } from "../../hooks/useRoomSocket";
import { v4 as uuidv4 } from 'uuid';

// Step Components
import PreviousSession from "./steps/previousSession.jsx";
import SelectMode from "./steps/selectMode";
import OfflinePlayersCount from "./steps/offlinePlayersCount";
import OfflinePlayersName from "./steps/offlinePlayersName";
import OnlineRoomDetails from "./steps/onlineRoomDetails";
import OnlineRoomName from "./steps/onlineRoomName";
import Waiting from "./steps/waiting";

const Input = () => {
  // Common States
  const [Step, setStep] = useState("Select-Mode");
  const [active, setActive] = useState(true);

  // Offline States
  const [offlineplayersCount, setofflineplayersCount] = useState(0);
  const [playersNames, setPlayersName] = useState({
    red: "",
    blue: "",
    green: "",
    yellow: ""
  });

  // Offline Functions
  // Auto-fill missing names to guarantee offline player count
  function handleOfflineStart() {
    let namesRecieved = Object.values(playersNames).filter(n => n !== "").length;
    const updated = { ...playersNames };
    if (namesRecieved < offlineplayersCount && updated.red == "")
      updated.red = `player ${++namesRecieved}`;
    if (namesRecieved < offlineplayersCount && updated.blue == "")
      updated.blue = `player ${++namesRecieved}`;
    if (namesRecieved < offlineplayersCount && updated.yellow == "")
      updated.yellow = `player ${++namesRecieved}`;
    if (namesRecieved < offlineplayersCount && updated.green == "")
      updated.green = `player ${++namesRecieved}`;
    setPlayersName(updated);
  }
  function flashError(error) {
    seterror(error);
    setTimeout(() => {
      seterror("")
    }, 1000)
  }

  // Online States
  const [roomCode, setroomCode] = useState("");
  const [inputRoomCode, setInputRoomCode] = useState("");
  const [error, seterror] = useState("");
  const [currUserName, setCurrUserName] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [onlinePlayers, setOnlinePlayers] = useState({});
  const [copied, setCopied] = useState(false)
  const [playerId, setPlayerId] = useState(() => {
    const saved = localStorage.getItem("playerId");
    if (saved) {
      return saved;
    }
    const newId = uid();
    localStorage.setItem("playerId", newId);
    return newId;
  });

  // Online Functions
  function isRoomExists() {
    if (inputRoomCode == "") return flashError("Enter Room Code")
    socket.emit("isRoomExists", { roomCode: inputRoomCode });
  }

  function uid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return uuidv4();
  }


  // When player clicks on NEXT button post writing name
  function handleRoomJoin() {
    if (currUserName == "") return flashError("Enter User Name");
    if (selectedColor == "") return flashError("Select a Color");
    if (roomCode == "") return socket.emit("JoinOnNewRoom", { roomCode, playerId, name: currUserName, color: selectedColor })
    socket.emit("JoinOnExistingRoom", { roomCode, playerId, name: currUserName, color: selectedColor });
  }

  function handleLeave() {
    socket.emit("leaveRoom", { playerId, roomCode })
  }

  function handleStart() {
    socket.emit("startGame", { playerId, roomCode });
  }

  // Socket Functions
  useRoomSocket(socket, {
    HandleError: (error) => {
      flashError(error);
    },

    onRoomFound: ({ roomCode, Names }) => {
      setroomCode(roomCode);
      setOnlinePlayers(Names);
      setStep("onlineRoomName");
    },

    onPlayersWaiting: ({ roomCode, Names }) => {
      setOnlinePlayers(Names);
      setroomCode(roomCode);
      setStep("waiting");
    },

    onGameStarted: () => {
      setActive(false);
    },

    onRoomLeaved: () => {
      setroomCode("");
      setInputRoomCode("");
      setOnlinePlayers({});
      setStep("Select-Mode");
    }
  }, active)

  // Render Steps
  function renderStep() {
    switch (Step) {
      case "previousSession":
        return (
          <PreviousSession
            onReconnect={handleReconnect}
            onDropPrev={handleDropPrevGame}
          />
        );

      case "Select-Mode":
        return <SelectMode setStep={setStep} />;

      case "OfflinePlayersCount":
        return (
          <OfflinePlayersCount
            setofflineplayersCount={setofflineplayersCount}
            setStep={setStep}
          />
        );

      case "OfflinePlayersName":
        return (
          <OfflinePlayersName
            playersNames={playersNames}
            setPlayersName={setPlayersName}
            onStart={handleOfflineStart}
            setStep={setStep}
          />
        );

      case "onlineRoomDetails":
        return (
          <OnlineRoomDetails
            setroomCode={setroomCode}
            inputRoomCode={inputRoomCode}
            setInputRoomCode={setInputRoomCode}
            error={error}
            seterror={seterror}
            isRoomExists={isRoomExists}
            setStep={setStep}
          />
        );

      case "onlineRoomName":
        return (
          <OnlineRoomName
            roomCode={roomCode}
            currUserName={currUserName}
            setCurrUserName={setCurrUserName}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onlinePlayers={onlinePlayers}
            error={error}
            seterror={seterror}
            handleRoomJoin={handleRoomJoin}
            copied={copied}
            setCopied={setCopied}
            setStep={setStep}
            setOnlinePlayers={setOnlinePlayers}
          />
        );

      case "waiting":
        return (
          <Waiting
            roomCode={roomCode}
            onlinePlayers={onlinePlayers}
            handleLeave={handleLeave}
            handleStart={handleStart}
            copied={copied}
            setCopied={setCopied}
            error={error}
          />
        );

      default:
        return null;
    }
  }
  return (
    active &&
    <div className="popup">
      <div className="popup-input"> {renderStep()} </div>
    </div>
  );
};

export default Input;

const OnlineRoomDetails = ({
  setroomCode,
  inputRoomCode,
  setInputRoomCode,
  error,
  seterror,
  isRoomExists,
  setStep
}) => {
  return (
    <>
      <b>Room Details</b>

      <input
        type="text"
        name="roomCode"
        placeholder="Enter Room Code"
        value={inputRoomCode}
        onChange={e => setInputRoomCode(e.target.value)}
      />

      {error && <span id="error">{error}</span>}

      <button className="input-btn" onClick={() => isRoomExists()}>Join Room</button>

      <button className="input-btn" onClick={() => { seterror(""); setroomCode(""); setStep("onlineRoomName"); }}>
        Create Room
      </button>

      <div className="navigate">
        <button onClick={() => { setStep("Select-Mode"); seterror("")}}>
          <b>BACK</b>
        </button>
      </div>
    </>
  );
};

export default OnlineRoomDetails;

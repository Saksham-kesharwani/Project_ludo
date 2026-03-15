const OnlineRoomName = ({
  roomCode,
  currUserName,
  setCurrUserName,
  selectedColor,
  setSelectedColor,
  onlinePlayers,
  error,
  seterror,
  handleRoomJoin,
  copied,
  setCopied,
  setStep,
  setOnlinePlayers
}) => {
  return (
    <>
      <b>Player Details</b>

      {roomCode && (
        <span>
          Room Code:
          <b
            style={{ cursor: "pointer" }}
            onClick={() => {
              navigator.clipboard.writeText(roomCode);
              setCopied(true);
              setTimeout(() => setCopied(false), 400);
            }}
          >
            {" "}{roomCode}
          </b>
          {copied && <><br/><a style={{ fontSize:"2vh" }}> (Copied)</a></>}
        </span>
      )}

      <input
        type="text"
        name="userName"
        placeholder="Enter Your Name"
        value={currUserName}
        onChange={e => setCurrUserName(e.target.value)}
      />

      {error && <span id="error">{error}</span>}

      <b>Select Color</b>

      <div className="navigate">
        {["red","blue","green","yellow"].map(color =>
          onlinePlayers[color] ? null : (
            <div
              key={color}
              className={`color-option ${selectedColor === color ? "selected" : ""} ${color}`}
              onClick={() => setSelectedColor(color)}
            ></div>
          )
        )}
      </div>

      <div className="navigate">
        <button onClick={() => {setStep("onlineRoomDetails"); seterror("");setSelectedColor("");setOnlinePlayers({})}}><b>BACK</b></button>
        <button onClick={handleRoomJoin}><b>NEXT</b></button>
      </div>
    </>
  );
};

export default OnlineRoomName;

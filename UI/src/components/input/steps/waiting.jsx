const Waiting = ({
  roomCode,
  onlinePlayers,
  handleLeave,
  handleStart,
  copied,
  setCopied,
  error
}) => {
  return (
    <>
      <b style={{ fontSize: "2.6vh", color: "red" }}>
        Waiting for other players...
      </b>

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

      {error && <span id="error">{error}</span>}

      <div className="list">
        {Object.keys(onlinePlayers).map(color => (
          <div key={color} className="list-item">
            <div className={`left-align ${color}`}></div>
            {onlinePlayers[color]}
          </div>
        ))}
      </div>

      <div className="navigate">
        <button onClick={handleLeave}><b>LEAVE</b></button>
        <button onClick={handleStart}><b>START</b></button>
      </div>
    </>
  );
};

export default Waiting;

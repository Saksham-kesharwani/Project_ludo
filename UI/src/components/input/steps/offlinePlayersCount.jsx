const OfflinePlayersCount = ({ setofflineplayersCount, setStep }) => {
  return (
    <>
      <b>Players Count</b>

      <button className="input-btn" onClick={() => { setofflineplayersCount(2); setStep("OfflinePlayersName"); }}>
        Two
      </button>

      <button className="input-btn" onClick={() => { setofflineplayersCount(3); setStep("OfflinePlayersName"); }}>
        Three
      </button>

      <button className="input-btn" onClick={() => { setofflineplayersCount(4); setStep("OfflinePlayersName"); }}>
        Four
      </button>

      <div className="navigate">
        <button onClick={() => setStep("Select-Mode")}>
          <b>BACK</b>
        </button>
      </div>
    </>
  );
};

export default OfflinePlayersCount;
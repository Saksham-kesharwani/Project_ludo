const SelectMode = ({ setStep }) => {
  return (
    <>
      <b>Play Mode</b>

      <button className="input-btn" onClick={() => setStep("onlineRoomDetails")}>
        Online
      </button>

      <button className="input-btn" onClick={() => setStep("OfflinePlayersCount")}>
        Offline
      </button>
    </>
  );
};

export default SelectMode;

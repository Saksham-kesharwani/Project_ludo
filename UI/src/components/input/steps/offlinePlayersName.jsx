const OfflinePlayersName = ({ playersNames, setPlayersName, onStart, setStep }) => {
  return (
    <>
      <b>Enter Names</b>

      {["red", "blue", "yellow", "green"].map(color => (
        <input
          key={color}
          type="text"
          name={color}
          placeholder={`${color[0].toUpperCase() + color.slice(1)} Player's Name`}
          value={playersNames[color]}
          onChange={e => setPlayersName(prev => ({ ...prev, [color]: e.target.value }))}
        />
      ))}

      <div className="navigate">
        <button onClick={() => setStep("OfflinePlayersCount")}><b>BACK</b></button>
        <button onClick={onStart}><b>START</b></button>
      </div>
    </>
  );
};

export default OfflinePlayersName;

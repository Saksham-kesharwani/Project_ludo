const previousSession = ({ onReconnect, onDropPrev }) => {
  return (
    <>
      <b>Previous Game Found!</b>

      <button className="input-btn" onClick={onReconnect}>
        Continue
      </button>

      <button className="input-btn" onClick={onDropPrev}>
        New Game
      </button>
    </>
  );
};

export default previousSession;
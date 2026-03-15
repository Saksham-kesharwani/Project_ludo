import { memo } from "react";

const Token = ({ color, setRef, x, onclick }) => {
  return (
    <div className="token" style={{left : x}} ref={setRef} onClick={onclick}>
      <div className="circle"></div>
      <div className="triangle"></div>
      <div className={`${color} innerCircle`}></div>
    </div>
  );
};

export default memo(Token);
import { memo } from "react";

const Cell = memo(({ className, children, setRef }) => {
  
  return (
    <div
      className={className}
      ref={setRef}
    >
      {children}
    </div>
  );
});

export default Cell;
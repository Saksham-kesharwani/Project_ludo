import { motion } from "framer-motion";

const Dice = ({ onclick, rollAngle }) => {
  const faces = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  const counting = ["zero", "one", "two", "three", "four", "five", "six"];

  return (
    <motion.div 
    animate={ rollAngle }
    transition={{ duration: 1 }}
    className="dice" 
    onClick={onclick}>
      {Object.entries(faces).map(([num, positions]) => (
        <div key={num} className={`face ${counting[num]}`}>
          {Array.from({ length: 9 }).map((_, i) =>
            positions.includes(i)
              ? <div key={i} className="c"></div>
              : <div key={i} className="empty"></div>
          )}
        </div>
      ))}
    </motion.div>
  );
};

export default Dice;

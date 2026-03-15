import { COLORS } from "./boardData"
const Arrow = ({color}) => {
  return (
    <div className={`arrow${COLORS.indexOf(color) + 1}`}></div>
  )
}

export default Arrow;
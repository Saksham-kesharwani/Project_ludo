import { memo } from "react"

const NameArea = ({color, value}) => {
  return (
    <div className={`${color}Name`}>{value}</div>
  )
}
export default memo(NameArea)
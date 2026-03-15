import { memo } from "react"

const TokenArea = ({color, children}) => {
  return (
    <div className={`${color}T`}>
      {children}
    </div>
  )
}

export default memo(TokenArea);
import TokenArea from "./TokenArea";
import NameArea from "./NameArea";
import { memo } from "react";

const HomeArea = ({color, children, Name}) => {
  return (
    <div className={`${color}-home`} >
      <div className="cont">
        <TokenArea color={color} children={children[0]}/>
        <TokenArea color={color} children={children[1]}/>
        <TokenArea color={color} children={children[2]}/>
        <TokenArea color={color} children={children[3]}/>
      </div>
      <NameArea color={color} value={Name}/>
    </div>
  )
}

export default memo(HomeArea);
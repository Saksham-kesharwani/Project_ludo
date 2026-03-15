const DiceContainer = ({color, children}) => {
  return (
    <div className={`dice${color}`}>
      {children}
    </div>
  )
}

export default DiceContainer
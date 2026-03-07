import Card from "./Card.jsx"
import Button from "./Button.jsx"
import Student from "./Student.jsx"
function App() {
  return(
    <>
    {/* <Card/>
    <Button/> */}
    <Student name="Anuj" age={12} isStudent={true}/>
    <Student name="Aditya" age={22} isStudent={false}/>
    <Student name="Kabir" age={32} isStudent={true}/>
    </>
  )
}

export default App

import { useState, useEffect } from "react";
import Feedback from "./components/Feedback";
import Controls from "./components/Controls";
import Statistics from "./components/Statistics";

function App() {
  const [good, setGood] = useState(0);
  const [netural, setNetural] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0);
  const [positive, setPositive] = useState(0);

  useEffect(() => {
    calculatePositiveFeedback()
  }, [total])

  const calculatePositiveFeedback = () => {
    const prec = total > 0 ? Math.round((good / total) * 100) : 0
    setPositive(prec);
  }


  return (
    <>
   <Controls setGood={setGood} setNetural={setNetural} setBad={setBad} setTotal={setTotal} total={total}/>
<Statistics  good={good} netural={netural} bad={bad} total={total} positive={positive}/>

      {/* <Feedback /> */}
    </>
  )
}

export default App

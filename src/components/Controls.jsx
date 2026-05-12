export default function Controls({setGood, setNetural, setBad, setTotal, total}) {
    
  const addGood = () => {
    setGood(g => g + 1);
    setTotal(total + 1);
  }

  const addNetural = () => {
    setNetural(g => g + 1);
    setTotal(total + 1);
  }
  const addBad = () => {
    setBad(g => g + 1);
    setTotal(total + 1);
  }

    return(
        <div>
               <h1>Please leave feedback</h1>
            
                  <ul>
                    <li><button onClick={addGood}>Good</button></li>
                    <li><button onClick={addNetural}>Netural</button></li>
                    <li><button onClick={addBad}>Bad</button></li>
                  </ul>
        </div>
    )
}
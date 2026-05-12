import { useEffect, useState } from "react"

export default function Feedback() {
    const [good, setGood] = useState(0);
    const [netural, setNetural] = useState(0);
    const [bad, setBad] = useState(0);
    const [total, setTotal] = useState(0);
    const [positive, setPositive] = useState(0);

    useEffect(() => {
        calculatePositiveFeedback()
    }, [total])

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

    const calculatePositiveFeedback = () => {
        const prec = total > 0 ? Math.round((good / total) * 100) : 0
        setPositive(prec);
    }

    return (
        <div>
            <h1>Please leave feedback</h1>

            <ul>
                <li><button onClick={addGood}>Good</button></li>
                <li><button onClick={addNetural}>Netural</button></li>
                <li><button onClick={addBad}>Bad</button></li>
            </ul>

            <h2>Statictics:</h2>
            <ul>
                <li>Good: {good}</li>
                <li>Netural: {netural}</li>
                <li>Bad: {bad}</li>
                <li>Total: {total}</li>
            </ul>

            <h3>Positive feedback: {positive}%</h3>
        </div>
    )
}
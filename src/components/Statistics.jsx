export default function Statistics({good, netural, bad, total, positive}) {
    

    return(
        <div>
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
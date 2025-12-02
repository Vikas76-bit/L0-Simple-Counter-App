import { useState } from 'react'
import './App.css'

function App() {
    // Using useState to manage count (starts at 0 as required)
    const [count, setCount] = useState(0)

    // Increment function - increases count by 1
    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1)
    }

    // Decrement function - decreases count by 1
    // BONUS: Prevents count from going below 0
    const handleDecrement = () => {
        if (count > 0) {
            setCount(prevCount => prevCount - 1)
        }
    }

    // Reset function - sets count back to 0
    const handleReset = () => {
        setCount(0)
    }

    // BONUS: Check if goal is reached (count = 10)
    const isGoalReached = count === 10

    return (
        <div className="counter-app">
            {/* Header */}
            <div className="counter-header">
                <h1 className="counter-title">Simple Counter App</h1>
                <p className="counter-subtitle">Track your count with style</p>
            </div>

            {/* Main Card */}
            <div className="counter-card">
                {/* BONUS: Goal Reached Message */}
                {isGoalReached && (
                    <div className="goal-message">
                        🎯 Goal Reached! 🎯
                    </div>
                )}

                {/* Counter Display */}
                <div className="counter-display">
                    <div className="counter-label">Current Count</div>
                    <div
                        className={`counter-value ${count > 0 ? 'animate-pulse' : ''}`}
                        key={count} /* Key forces re-animation on count change */
                    >
                        {count}
                    </div>
                </div>

                {/* Button Controls */}
                <div className="button-container">
                    {/* Decrement Button - Disabled when count is 0 (BONUS feature) */}
                    <button
                        onClick={handleDecrement}
                        className="counter-btn btn-decrement"
                        disabled={count === 0}
                        aria-label="Decrement counter"
                        id="decrement-btn"
                    >
                        − Decrement
                    </button>

                    {/* Reset Button */}
                    <button
                        onClick={handleReset}
                        className="counter-btn btn-reset"
                        aria-label="Reset counter"
                        id="reset-btn"
                    >
                        ↺ Reset
                    </button>

                    {/* Increment Button */}
                    <button
                        onClick={handleIncrement}
                        className="counter-btn btn-increment"
                        aria-label="Increment counter"
                        id="increment-btn"
                    >
                        + Increment
                    </button>
                </div>
            </div>

        </div>
    )
}

export default App

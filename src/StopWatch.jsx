
import { useState, useEffect, useRef } from 'react';
function StopWatch () {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null); /* Persistent storage WITHOUT re-render */

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000); /*setInterval is used to update the time every second is a pre-built JavaScript function (provided by the browser)*/
        } else {
            clearInterval(intervalRef.current);
        }

        return () => clearInterval(intervalRef.current);/* Clear interval stops the interval */
    }, [isRunning]);

    const startStopwatch = () => {
        setIsRunning(true);
    };

    const stopStopwatch = () => {
        setIsRunning(false);
    };

    const resetStopwatch = () => {
        setIsRunning(false);
        setTime(0);
    };
     // ⏱️ TIME CONVERSION LOGIC
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    // 🧠 FORMAT FUNCTION (adds leading 0)
    const formatTime = (num) => String(num).padStart(2, '0');

    
    return (
       
    <div className="container">
        <h1 className="time">    {formatTime(hours)} : {formatTime(minutes)} : {formatTime(seconds)}</h1>

        <button className="start" onClick={startStopwatch}>
            Start
        </button>

        <button className="stop" onClick={stopStopwatch}>
            Stop
        </button>

        <button className="reset" onClick={resetStopwatch}>
            Reset
        </button>
    </div>
);
   
}
export default StopWatch
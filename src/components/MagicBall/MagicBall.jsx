import { useState } from "react";
import { predictions } from "../../data/predictions";
import styles from './MagicBall.module.css';

function MadicBall() {
    const [screen, setScreen] = useState('input');
    const [question, setQuestion] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [isThinking, setIsThinking] = useState(false);
    const [error, setError] = useState('');

    function handleAsk() {
        if (predictions.length === 0) {
                setError('Предсказания недоступны')
                return;
            } 
        if (!question.trim()) {
                setError('Сначала задайте вопрос');
                return;
        }

        setError('');
        setScreen('result')
        setIsThinking(true);
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * predictions.length);
        setPrediction(predictions[randomIndex]);
        setIsThinking(false);
        }, 2000);
    }

    function handleBack() {
        setScreen('input');
        setQuestion('');
        setPrediction(null);
        setIsThinking(false);
        setError('');
    }

    return (
        <div className={styles.container}>
            <h1>магический шар</h1>
            {screen === 'input' && (
                <div className={styles.inputScreen}>
                    <input type="text" placeholder="задайте вопрос..."
                    value={question}
                    onChange={(e) => {
                        setQuestion(e.target.value);
                        if (error) setError('')
                    }}
                className={styles.input}
            />
            <button onClick={handleAsk} className={styles.askBtn}>получить предсказание</button>
            {error && <p className={styles.error}>{error}</p>}
            </div>
            )}
            
            {screen === 'result' && (
                <div className={styles.resultScreen}>
                    <div className={styles.ball}>
                {isThinking ? (
                    <span className={styles.ballText}>Думает...</span>
                ) : (
                    prediction && <span className={styles.ballText}>{prediction}</span>
                )}
            </div>

            {!isThinking && (
                <button onClick={handleBack} className={styles.backBtn}>
                    Спросить еще раз
                </button>
            )}
                </div>
            )}
        </div>
    );
}
export default MadicBall;
import { useState, useEffect } from 'react';
import { Card, Button, Row, Col } from 'antd';
import GameBoard from './components/GameBoard';
import GuessInput from './components/GuessInput';
import GameResult from './components/GameResult';
import GameStats from './components/GameStats';
import styles from './index.less';

/**
 * GuessGame Page - Main component for the number guessing game
 * Manages game state and coordinates between child components
 */
const GuessGame = () => {
	// Game state variables
	const [secretNumber, setSecretNumber] = useState<number>(0);
	const [guesses, setGuesses] = useState<number[]>([]);
	const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
	const [message, setMessage] = useState<string>('');

	/**
	 * Initialize the game when component mounts
	 */
	useEffect(() => {
		startNewGame();
	}, []);

	/**
	 * Start a new game by generating a random number and resetting state
	 */
	const startNewGame = () => {
		const randomNum = Math.floor(Math.random() * 100) + 1; // Generate random number 1-100
		setSecretNumber(randomNum);
		setGuesses([]);
		setGameStatus('playing');
		setMessage('');
	};

	/**
	 * Handle guess submission
	 * @param guess - The number guessed by the player
	 */
	const handleGuess = (guess: number) => {
		// Validate input
		if (guess < 1 || guess > 100) {
			setMessage('Vui lòng nhập số từ 1 đến 100!');
			return;
		}

		// Add guess to history
		const newGuesses = [...guesses, guess];
		setGuesses(newGuesses);

		// Determine game result
		if (guess === secretNumber) {
			setGameStatus('won');
			setMessage('Chúc mừng! Bạn đã đoán đúng!');
		} else if (guess < secretNumber) {
			setMessage('Bạn đoán quá thấp!');
		} else {
			setMessage('Bạn đoán quá cao!');
		}

		// Check if player has used all guesses
		if (newGuesses.length >= 10 && guess !== secretNumber) {
			setGameStatus('lost');
			setMessage(`Bạn đã hết lượt! Số đúng là ${secretNumber}.`);
		}
	};

	// Determine if player can still make guesses
	const canGuess = gameStatus === 'playing' && guesses.length < 10;

	return (
		<div className={styles.guessGameContainer}>
			<Card className={styles.mainCard} title="Trò Chơi Đoán Số">
				<Row gutter={[24, 24]}>
					{/* Left side - Game Board */}
					<Col xs={24} sm={24} md={12}>
						<GameBoard guesses={guesses} secretNumber={secretNumber} gameStatus={gameStatus} />
					</Col>

					{/* Right side - Game Input and Info */}
					<Col xs={24} sm={24} md={12}>
						{/* Game Stats */}
						<div className={styles.statsWrapper}>
							<GameStats guessesCount={guesses.length} secretNumber={secretNumber} />
						</div>

						{/* Game Result Message */}
						{message && (
							<div className={styles.messageWrapper}>
								<GameResult message={message} gameStatus={gameStatus} />
							</div>
						)}

						{/* Input Section */}
						{canGuess && (
							<div className={styles.inputWrapper}>
								<GuessInput onGuess={handleGuess} />
							</div>
						)}

						{/* Game End Actions */}
						{gameStatus !== 'playing' && (
							<div className={styles.actionWrapper}>
								<Button type="primary" size="large" block onClick={startNewGame}>
									Chơi Lại
								</Button>
							</div>
						)}
					</Col>
				</Row>
			</Card>
		</div>
	);
};

export default GuessGame;

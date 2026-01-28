import { Card, Tag, Empty } from 'antd';
import styles from './GameBoard.less';

/**
 * Props for GameBoard component
 */
interface GameBoardProps {
	guesses: number[];
	secretNumber: number;
	gameStatus: 'playing' | 'won' | 'lost';
}

/**
 * GameBoard Component - Displays the game board with guess history
 * Shows all guesses made so far and provides visual feedback
 */
const GameBoard = ({ guesses, secretNumber, gameStatus }: GameBoardProps) => {
	/**
	 * Determine the color/status of each guess
	 * @param guess - The guessed number
	 * @returns Tag color based on whether guess is correct, too high, or too low
	 */
	const getGuessTag = (guess: number) => {
		if (guess === secretNumber) {
			return <Tag color="green">Đúng: {guess}</Tag>;
		}
		if (guess < secretNumber) {
			return <Tag color="blue">Thấp: {guess}</Tag>;
		}
		return <Tag color="red">Cao: {guess}</Tag>;
	};

	return (
		<Card title="Bảng Dự Đoán" className={styles.gameBoardCard}>
			<div className={styles.boardContent}>
				{guesses.length === 0 ? (
					<Empty description="Chưa có dự đoán nào" />
				) : (
					<div className={styles.guessesContainer}>
						{guesses.map((guess, index) => (
							<div key={index} className={styles.guessItem}>
								<span className={styles.guessOrder}>Lượt {index + 1}:</span>
								<span className={styles.guessValue}>{getGuessTag(guess)}</span>
							</div>
						))}
					</div>
				)}

				{/* Show secret number when game is won or lost */}
				{gameStatus !== 'playing' && (
					<div className={styles.secretNumberContainer}>
						<div className={styles.divider} />
						<div className={styles.secretNumber}>
							<span className={styles.label}>Số bí mật:</span>
							<span className={styles.number}>{secretNumber}</span>
						</div>
					</div>
				)}
			</div>
		</Card>
	);
};

export default GameBoard;

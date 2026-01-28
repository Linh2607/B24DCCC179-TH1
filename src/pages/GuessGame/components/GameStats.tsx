import { Row, Col, Statistic, Progress } from 'antd';
import { FireOutlined, RiseOutlined } from '@ant-design/icons';
import styles from './GameStats.less';

/**
 * Props for GameStats component
 */
interface GameStatsProps {
	guessesCount: number;
	secretNumber: number;
}

/**
 * GameStats Component - Displays game statistics and progress
 * Shows the number of guesses made and remaining attempts
 */
const GameStats = ({ guessesCount, secretNumber }: GameStatsProps) => {
	// Maximum number of guesses allowed
	const MAX_GUESSES = 10;

	// Calculate remaining guesses
	const remainingGuesses = MAX_GUESSES - guessesCount;

	// Calculate progress percentage
	const progressPercent = (guessesCount / MAX_GUESSES) * 100;

	/**
	 * Determine progress color based on how many guesses are left
	 */
	const getProgressColor = () => {
		if (remainingGuesses > 5) return '#52c41a'; // Green - plenty of guesses left
		if (remainingGuesses > 2) return '#faad14'; // Orange - getting low
		return '#ff4d4f'; // Red - very few guesses left
	};

	return (
		<div className={styles.gameStatsContainer}>
			{/* Stats Row */}
			<Row gutter={[16, 16]}>
				{/* Guesses Made */}
				<Col xs={12} sm={12}>
					<Statistic
						title="Dự Đoán Đã Làm"
						value={guessesCount}
						suffix={`/ ${MAX_GUESSES}`}
						prefix={<FireOutlined />}
						valueStyle={{ color: '#667eea', fontSize: 24, fontWeight: 'bold' }}
						className={styles.statistic}
					/>
				</Col>

				{/* Remaining Guesses */}
				<Col xs={12} sm={12}>
					<Statistic
						title="Còn Lại"
						value={remainingGuesses}
						prefix={<RiseOutlined />}
						valueStyle={{
							color: remainingGuesses > 5 ? '#52c41a' : remainingGuesses > 2 ? '#faad14' : '#ff4d4f',
							fontSize: 24,
							fontWeight: 'bold',
						}}
						className={styles.statistic}
					/>
				</Col>
			</Row>

			{/* Progress Bar */}
			<div className={styles.progressContainer}>
				<div className={styles.progressLabel}>Tiến Độ</div>
				<Progress
					percent={Math.round(progressPercent)}
					strokeColor={getProgressColor()}
					status={guessesCount >= MAX_GUESSES ? 'exception' : 'active'}
				/>
			</div>

			{/* Secret Number Range Info */}
			<div className={styles.infoBox}>
				<p>🎯 Số bí mật nằm trong khoảng: <strong>1 - 100</strong></p>
				<p>⏱️ Bạn còn <strong>{remainingGuesses}</strong> lượt để đoán đúng</p>
			</div>
		</div>
	);
};

export default GameStats;

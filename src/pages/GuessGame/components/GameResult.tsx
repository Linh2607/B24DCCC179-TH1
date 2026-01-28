import { Alert } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, SmileOutlined } from '@ant-design/icons';
import styles from './GameResult.less';

/**
 * Props for GameResult component
 */
interface GameResultProps {
	message: string;
	gameStatus: 'playing' | 'won' | 'lost';
}

/**
 * GameResult Component - Displays the result message and feedback to the player
 * Shows different styles based on the game status (playing, won, or lost)
 */
const GameResult = ({ message, gameStatus }: GameResultProps) => {
	/**
	 * Determine alert type based on game status
	 */
	const getAlertType = (): 'success' | 'error' | 'warning' | 'info' => {
		if (gameStatus === 'won') {
			return 'success';
		}
		if (gameStatus === 'lost') {
			return 'error';
		}
		return 'info';
	};

	/**
	 * Determine icon based on game status
	 */
	const getIcon = () => {
		if (gameStatus === 'won') {
			return <CheckCircleOutlined style={{ fontSize: 20 }} />;
		}
		if (gameStatus === 'lost') {
			return <CloseCircleOutlined style={{ fontSize: 20 }} />;
		}
		return <SmileOutlined style={{ fontSize: 20 }} />;
	};

	return (
		<div className={styles.gameResultContainer}>
			<Alert
				message={message}
				type={getAlertType()}
				icon={getIcon()}
				showIcon
				closable={false}
				className={styles.resultAlert}
			/>
		</div>
	);
};

export default GameResult;

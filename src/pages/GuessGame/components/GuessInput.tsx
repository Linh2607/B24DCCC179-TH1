import { useState } from 'react';
import { Button, InputNumber, Tooltip } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import styles from './GuessInput.less';

/**
 * Props for GuessInput component
 */
interface GuessInputProps {
	onGuess: (guess: number) => void;
}

/**
 * GuessInput Component - Handles user input for guessing the number
 * Provides input field and submit button for player to make a guess
 */
const GuessInput = ({ onGuess }: GuessInputProps) => {
	// Input value state
	const [inputValue, setInputValue] = useState<number | null>(null);

	/**
	 * Handle the submit action when user makes a guess
	 */
	const handleSubmit = () => {
		// Validate input is a valid number
		if (inputValue === null || inputValue === undefined) {
			alert('Vui lòng nhập một số!');
			return;
		}

		// Call parent's onGuess callback
		onGuess(inputValue);

		// Reset input field for next guess
		setInputValue(null);
	};

	/**
	 * Handle Enter key press for quick submission
	 */
	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter') {
			handleSubmit();
		}
	};

	return (
		<div className={styles.guessInputContainer}>
			<h3 className={styles.title}>Nhập Dự Đoán Của Bạn</h3>
			<p className={styles.description}>Nhập một số từ 1 đến 100</p>

			<div style={{ width: '100%' }}>
				{/* Input field for number */}
				<Tooltip title="Nhập số từ 1 đến 100">
					<InputNumber
						className={styles.inputField}
						min={1}
						max={100}
						value={inputValue}
						onChange={(value) => setInputValue(value)}
						onKeyPress={handleKeyPress}
						placeholder="1-100"
						size="large"
						style={{ width: '100%' }}
					/>
				</Tooltip>
			</div>

			{/* Submit button */}
			<Button
				type="primary"
				size="large"
				block
				onClick={handleSubmit}
				className={styles.submitButton}
				icon={<SendOutlined />}
			>
				Gửi Dự Đoán
			</Button>

			{/* Helpful tips */}
			<div className={styles.tips}>
				<p>💡 Mẹo: Hãy dùng thông tin phản hồi từ lần trước để dự đoán chính xác hơn!</p>
			</div>
		</div>
	);
};

export default GuessInput;

import { Card, Row, Col, Statistic } from 'antd';
import { CheckCircleOutlined, CopyOutlined, ClockCircleOutlined } from '@ant-design/icons';
import styles from './TodoStats.less';

/**
 * Interface cho Todo item
 */
interface Todo {
	id: string;
	title: string;
	description: string;
	completed: boolean;
	createdAt: number;
	updatedAt: number;
}

/**
 * Props for TodoStats component
 */
interface TodoStatsProps {
	todos: Todo[];
}

/**
 * TodoStats Component - Hiển thị thống kê về danh sách todo
 * Cho thấy tổng số công việc, hoàn thành, còn lại
 */
const TodoStats = ({ todos }: TodoStatsProps) => {
	// Calculate statistics
	const totalTodos = todos.length;
	const completedTodos = todos.filter((todo) => todo.completed).length;
	const remainingTodos = totalTodos - completedTodos;

	// Calculate completion percentage
	const completionPercent = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

	return (
		<Card className={styles.statsCard} title="Thống Kê">
			<Row gutter={[12, 12]}>
				{/* Total Todos */}
				<Col span={24}>
					<Statistic
						title="Tổng Công Việc"
						value={totalTodos}
						prefix={<CopyOutlined />}
						valueStyle={{ color: '#667eea', fontSize: 24, fontWeight: 'bold' }}
						className={styles.statistic}
					/>
				</Col>

				{/* Completed Todos */}
				<Col span={24}>
					<Statistic
						title="Hoàn Thành"
						value={completedTodos}
						prefix={<CheckCircleOutlined />}
						suffix={`(${completionPercent}%)`}
						valueStyle={{ color: '#52c41a', fontSize: 24, fontWeight: 'bold' }}
						className={styles.statistic}
					/>
				</Col>

				{/* Remaining Todos */}
				<Col span={24}>
					<Statistic
						title="Còn Lại"
						value={remainingTodos}
						prefix={<ClockCircleOutlined />}
						valueStyle={{
							color: remainingTodos > 0 ? '#faad14' : '#999',
							fontSize: 24,
							fontWeight: 'bold',
						}}
						className={styles.statistic}
					/>
				</Col>

				{/* Progress Message */}
				<Col span={24}>
					<div className={styles.progressMessage}>
						{totalTodos === 0 ? (
							<p>Hãy thêm một công việc để bắt đầu!</p>
						) : remainingTodos === 0 ? (
							<p style={{ color: '#52c41a', fontWeight: 'bold' }}>
								🎉 Tuyệt vời! Bạn đã hoàn thành tất cả công việc!
							</p>
						) : (
							<p>
								Bạn cần hoàn thành <strong>{remainingTodos}</strong> công việc nữa
							</p>
						)}
					</div>
				</Col>
			</Row>
		</Card>
	);
};

export default TodoStats;

import { Card, Button, Checkbox, Space, Popconfirm, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, CalendarOutlined } from '@ant-design/icons';
import styles from './TodoItem.less';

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
 * Props for TodoItem component
 */
interface TodoItemProps {
	todo: Todo;
	onToggleComplete: () => void;
	onEdit: () => void;
	onDelete: () => void;
}

/**
 * TodoItem Component - Hiển thị một todo item riêng lẻ
 * Cho phép toggle, edit, và delete todo
 */
const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }: TodoItemProps) => {
	/**
	 * Format timestamp to readable date
	 * @param timestamp - Unix timestamp
	 * @returns Formatted date string
	 */
	const formatDate = (timestamp: number): string => {
		const date = new Date(timestamp);
		return date.toLocaleDateString('vi-VN', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	return (
		<Card className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
			<div className={styles.itemContent}>
				{/* Checkbox for toggle completion */}
				<Checkbox
					checked={todo.completed}
					onChange={onToggleComplete}
					className={styles.checkbox}
				/>

				{/* Todo Content */}
				<div className={styles.content}>
					<div className={styles.header}>
						<h4 className={styles.title}>{todo.title}</h4>
						{todo.completed && <Tag color="green">Hoàn thành</Tag>}
					</div>

					{/* Description */}
					<p className={styles.description}>{todo.description}</p>

					{/* Created/Updated Date Info */}
					<div className={styles.dateInfo}>
						<CalendarOutlined style={{ marginRight: 6, color: '#999' }} />
						<span className={styles.dateText}>
							Tạo: {formatDate(todo.createdAt)}
						</span>
						{todo.updatedAt !== todo.createdAt && (
							<>
								<span className={styles.separator}>•</span>
								<span className={styles.dateText}>
									Sửa: {formatDate(todo.updatedAt)}
								</span>
							</>
						)}
					</div>
				</div>

				{/* Action Buttons */}
				<Space className={styles.actions}>
					{/* Edit Button */}
					<Button
						type="text"
						size="small"
						icon={<EditOutlined />}
						onClick={onEdit}
						className={styles.editButton}
						title="Chỉnh sửa"
					/>

					{/* Delete Button with Confirmation */}
					<Popconfirm
						title="Xóa công việc?"
						okText="Xóa"
						cancelText="Hủy"
						onConfirm={onDelete}
					>
						<Button
							type="text"
							size="small"
							danger
							icon={<DeleteOutlined />}
							title="Xóa"
						/>
					</Popconfirm>
				</Space>
			</div>
		</Card>
	);
};

export default TodoItem;

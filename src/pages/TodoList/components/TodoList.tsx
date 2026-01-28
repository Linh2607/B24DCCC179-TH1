import { Card } from 'antd';
import TodoItem from './TodoItem';
import styles from './TodoList.less';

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
 * Props for TodoList component
 */
interface TodoListProps {
	todos: Todo[];
	onToggleComplete: (id: string) => void;
	onEdit: (todo: Todo) => void;
	onDelete: (id: string) => void;
}

/**
 * TodoList Component - Hiển thị danh sách các todo items
 * Quản lý các tương tác với từng todo (toggle, edit, delete)
 */
const TodoList = ({ todos, onToggleComplete, onEdit, onDelete }: TodoListProps) => {
	// Tính toán số todo hoàn thành
	const completedCount = todos.filter((todo) => todo.completed).length;

	return (
		<Card title={`Công Việc (${completedCount}/${todos.length} hoàn thành)`} className={styles.listCard}>
			<div className={styles.listContainer}>
				{todos.map((todo) => (
					<TodoItem
						key={todo.id}
						todo={todo}
						onToggleComplete={() => onToggleComplete(todo.id)}
						onEdit={() => onEdit(todo)}
						onDelete={() => onDelete(todo.id)}
					/>
				))}
			</div>
		</Card>
	);
};

export default TodoList;

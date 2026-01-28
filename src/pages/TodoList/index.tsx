import { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Empty, Spin } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import TodoForm from './components/TodoForm';
import TodoListComponent from './components/TodoList';
import TodoStats from './components/TodoStats';
import styles from './index.less';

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
 * TodoList Page - Main component for todo list management
 * Manages todo state from localStorage and coordinates between components
 */
const TodoListPage = () => {
	// State variables
	const [todos, setTodos] = useState<Todo[]>([]);
	const [isFormVisible, setIsFormVisible] = useState(false);
	const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	// Storage key for localStorage
	const STORAGE_KEY = 'todo_list_data';

	/**
	 * Load todos from localStorage on component mount
	 */
	useEffect(() => {
		loadTodosFromStorage();
	}, []);

	/**
	 * Load todos from localStorage
	 */
	const loadTodosFromStorage = () => {
		try {
			setIsLoading(true);
			const storedData = localStorage.getItem(STORAGE_KEY);
			if (storedData) {
				const parsedTodos = JSON.parse(storedData);
				setTodos(Array.isArray(parsedTodos) ? parsedTodos : []);
			}
		} catch (error) {
			console.error('Error loading todos from localStorage:', error);
			setTodos([]);
		} finally {
			setIsLoading(false);
		}
	};

	/**
	 * Save todos to localStorage
	 * @param todosToSave - Array of todos to save
	 */
	const saveTodosToStorage = (todosToSave: Todo[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
		} catch (error) {
			console.error('Error saving todos to localStorage:', error);
		}
	};

	/**
	 * Add a new todo
	 * @param title - Title of the new todo
	 * @param description - Description of the new todo
	 */
	const handleAddTodo = (title: string, description: string) => {
		const newTodo: Todo = {
			id: Date.now().toString(), // Generate unique ID using timestamp
			title,
			description,
			completed: false,
			createdAt: Date.now(),
			updatedAt: Date.now(),
		};

		const updatedTodos = [newTodo, ...todos]; // Add new todo at beginning
		setTodos(updatedTodos);
		saveTodosToStorage(updatedTodos);
		setIsFormVisible(false);
		setEditingTodo(null);
	};

	/**
	 * Update an existing todo
	 * @param id - ID of the todo to update
	 * @param title - Updated title
	 * @param description - Updated description
	 */
	const handleUpdateTodo = (id: string, title: string, description: string) => {
		const updatedTodos = todos.map((todo) =>
			todo.id === id
				? {
						...todo,
						title,
						description,
						updatedAt: Date.now(),
					}
				: todo
		);

		setTodos(updatedTodos);
		saveTodosToStorage(updatedTodos);
		setIsFormVisible(false);
		setEditingTodo(null);
	};

	/**
	 * Delete a todo
	 * @param id - ID of the todo to delete
	 */
	const handleDeleteTodo = (id: string) => {
		const updatedTodos = todos.filter((todo) => todo.id !== id);
		setTodos(updatedTodos);
		saveTodosToStorage(updatedTodos);
	};

	/**
	 * Toggle todo completion status
	 * @param id - ID of the todo to toggle
	 */
	const handleToggleComplete = (id: string) => {
		const updatedTodos = todos.map((todo) =>
			todo.id === id
				? {
						...todo,
						completed: !todo.completed,
						updatedAt: Date.now(),
					}
				: todo
		);

		setTodos(updatedTodos);
		saveTodosToStorage(updatedTodos);
	};

	/**
	 * Open form to edit an existing todo
	 * @param todo - The todo to edit
	 */
	const handleEditTodo = (todo: Todo) => {
		setEditingTodo(todo);
		setIsFormVisible(true);
	};

	/**
	 * Close form and clear editing state
	 */
	const handleCloseForm = () => {
		setIsFormVisible(false);
		setEditingTodo(null);
	};

	/**
	 * Handle form submission
	 */
	const handleFormSubmit = (title: string, description: string) => {
		if (editingTodo) {
			handleUpdateTodo(editingTodo.id, title, description);
		} else {
			handleAddTodo(title, description);
		}
	};

	return (
		<div className={styles.todoListContainer}>
			<Card className={styles.mainCard} title="Danh Sách Công Việc">
				<Spin spinning={isLoading} tip="Đang tải...">
					<Row gutter={[24, 24]}>
						{/* Left side - Stats and Add Button */}
						<Col xs={24} sm={24} md={8}>
							{/* Statistics */}
							<div className={styles.statsWrapper}>
								<TodoStats todos={todos} />
							</div>

							{/* Add New Todo Button */}
							<Button
								type="primary"
								size="large"
								block
								icon={<PlusOutlined />}
								onClick={() => {
									setEditingTodo(null);
									setIsFormVisible(true);
								}}
								className={styles.addButton}
							>
								Thêm Mới
							</Button>
						</Col>

						{/* Right side - Todo Form and List */}
						<Col xs={24} sm={24} md={16}>
							{/* Todo Form */}
							{isFormVisible && (
								<div className={styles.formWrapper}>
									<TodoForm
										initialData={editingTodo}
										onSubmit={handleFormSubmit}
										onCancel={handleCloseForm}
									/>
								</div>
							)}

							{/* Todo List */}
							{todos.length > 0 ? (
								<TodoListComponent
									todos={todos}
									onToggleComplete={handleToggleComplete}
									onEdit={handleEditTodo}
									onDelete={handleDeleteTodo}
								/>
							) : (
								<div className={styles.emptyWrapper}>
									<Empty
										description="Chưa có công việc nào"
										style={{ marginTop: '50px' }}
									/>
									<p className={styles.emptyHint}>
										Hãy thêm một công việc mới để bắt đầu!
									</p>
								</div>
							)}
						</Col>
					</Row>
				</Spin>
			</Card>
		</div>
	);
};

export default TodoListPage;

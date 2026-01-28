import { Form, Input, Button, Card } from 'antd';
import { SaveOutlined, CloseOutlined } from '@ant-design/icons';
import styles from './TodoForm.less';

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
 * Props for TodoForm component
 */
interface TodoFormProps {
	initialData?: Todo | null;
	onSubmit: (title: string, description: string) => void;
	onCancel: () => void;
}

/**
 * TodoForm Component - Form để thêm mới hoặc chỉnh sửa todo
 * Cho phép người dùng nhập tiêu đề và mô tả
 */
const TodoForm = ({ initialData, onSubmit, onCancel }: TodoFormProps) => {
	// Form instance
	const [form] = Form.useForm();

	// Determine if editing
	const isEditing = !!initialData;

	/**
	 * Handle form submission
	 */
	const handleSubmit = async () => {
		try {
			// Validate form
			const values = await form.validateFields();
			const { title, description } = values;

			// Call parent's onSubmit callback
			onSubmit(title.trim(), description.trim());

			// Reset form
			form.resetFields();
		} catch (error) {
			console.error('Form validation failed:', error);
		}
	};

	/**
	 * Handle cancel
	 */
	const handleCancel = () => {
		form.resetFields();
		onCancel();
	};

	return (
		<Card className={styles.formCard} title={isEditing ? 'Chỉnh Sửa Công Việc' : 'Thêm Công Việc Mới'}>
			<Form
				form={form}
				layout="vertical"
				initialValues={{
					title: initialData?.title || '',
					description: initialData?.description || '',
				}}
				className={styles.form}
			>
				{/* Title Field */}
				<Form.Item
					name="title"
					label="Tiêu Đề"
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập tiêu đề công việc!',
						},
						{
							min: 1,
							message: 'Tiêu đề phải có ít nhất 1 ký tự!',
						},
						{
							max: 100,
							message: 'Tiêu đề không được vượt quá 100 ký tự!',
						},
					]}
				>
					<Input
						placeholder="Ví dụ: Học React Hooks"
						size="large"
						maxLength={100}
						showCount
					/>
				</Form.Item>

				{/* Description Field */}
				<Form.Item
					name="description"
					label="Mô Tả"
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập mô tả công việc!',
						},
						{
							max: 500,
							message: 'Mô tả không được vượt quá 500 ký tự!',
						},
					]}
				>
					<Input.TextArea
						placeholder="Ví dụ: Học về useState, useEffect, useContext..."
						rows={4}
						maxLength={500}
						showCount
					/>
				</Form.Item>

				{/* Action Buttons */}
				<div className={styles.actions}>
					<Button
						type="primary"
						size="large"
						onClick={handleSubmit}
						icon={<SaveOutlined />}
						className={styles.submitButton}
					>
						{isEditing ? 'Cập Nhật' : 'Thêm Mới'}
					</Button>
					<Button
						size="large"
						onClick={handleCancel}
						icon={<CloseOutlined />}
					>
						Hủy
					</Button>
				</div>
			</Form>
		</Card>
	);
};

export default TodoForm;

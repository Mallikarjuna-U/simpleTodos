import './index.css'

const TodoItem = props => {
  const {todoList, onDeleteTodo} = props
  const {id, title} = todoList
  const onDelete = () => {
    onDeleteTodo(id)
  }
  return (
    <li className="todo-container">
      <p className="todo-content">{title}</p>
      <button className="delete-button" type="button" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem

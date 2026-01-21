import type { ChangeEvent } from "react"
import type { ITodoData } from "../App"

interface ITodoElement extends ITodoData {
    todoDeleteEvent: (id: number) => void,
    inputChangeEvent: (e: ChangeEvent<HTMLInputElement>) => void,
}

export const TodoElement = ({id, name, active, todoDeleteEvent, inputChangeEvent}:ITodoElement) => {

    return (
        <li className={`todo-item `}>
            <input
                type="checkbox"
                className="todo-checkbox"
                onChange={inputChangeEvent}
                name="active"
                value={id}
                checked={!active}
            />
            <span className={`todo-text ${active ? '' : 'completed'}`}>
                {name}
            </span>
            <button onClick={() => todoDeleteEvent(id)} className="btn btn-delete">
                Удалить
            </button>
        </li>
    )
}
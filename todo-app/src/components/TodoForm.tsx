import type { ChangeEvent, FormEvent } from "react"
import type { ITodoBeta } from "../App"

interface IFormProps {
    data: ITodoBeta,
    inputChangeEvent: (e: ChangeEvent<HTMLInputElement>) => void,
    formSubmitEvent: (e: FormEvent<HTMLFormElement>) => void
}

export const TodoForm = ({data, inputChangeEvent, formSubmitEvent}: IFormProps) => {

    return (
        <form onSubmit={formSubmitEvent} className="todo-form" >
            <input
                onChange={inputChangeEvent}
                type="text"
                className="todo-input"
                name="name"
                value={data.name}
                placeholder="Введите новую задачу..."
            />
            <button type="submit" className="btn btn-add">
                Добавить
            </button>
        </form>
    )
}
import type { ChangeEvent } from "react"
import type { ITodoData } from "../App"
import { TodoElement } from "./TodoElement"

interface ITodoList {
    data: ITodoData[],
    todoDeleteEvent: (id: number) => void,
    inputChangeEvent: (e: ChangeEvent<HTMLInputElement>) => void
}

export const TodoList = ({data, todoDeleteEvent, inputChangeEvent}: ITodoList) => {

    return (
        <>
            <div className="todo-counter">
                Всего задач: {data.reduce((acc) => acc+1, 0)}
            </div>
            
            <ul className="todo-list">
                {data.map((el) => (
                    <TodoElement inputChangeEvent={inputChangeEvent} todoDeleteEvent={todoDeleteEvent} key={el.id} {...el} />
                ))}
            </ul>
        </>
    )
}
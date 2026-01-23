import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { TodoBar } from "./components/TodoBar"
import { TodoForm } from "./components/TodoForm"
import { TodoList } from "./components/TodoList"

export type TFilter = '' | 'active' | 'done'

export interface ITodoData {
    id: number,
    name: string,
    active: boolean
}

export interface ITodoBeta {
    name: string,
    active: boolean
}

function App() {
    const [todoList, setTodoList] = useState<ITodoData[]>([])
    const [filtTodoList, setFiltTodoList] = useState<ITodoData[]>(todoList)
    const [todoItem, setTodoItem] = useState<ITodoBeta>({name: '', active: true})
    const [filter, setFilter] = useState<TFilter>('')

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target
        setTodoItem(prev => ({...prev, [name]: value}))
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const todo = {
            id: Date.now(),
            ...todoItem
        }
        setTodoList(prev => [...prev, todo])
        setTodoItem({name: '', active: true})
    }
    const handleActive = (e: ChangeEvent<HTMLInputElement>) => {
        const {value} = e.target

        setTodoList(prev => prev.map((el) => el.id == +value ? {...el, active: !el.active} : el))        
    }

    const handleDelete = (id: number) => {
        setTodoList(prev => prev.filter((el) => el.id !== id))
        window.localStorage.clear()
    }

    const handleFilters = (type: TFilter) => {
        setFilter(type)
    }

    useEffect(() => {
        filter ? filter == 'active' ? setFiltTodoList(todoList.filter((el) => el.active == true)) : setFiltTodoList(todoList.filter((el) => el.active == false)) : setFiltTodoList(todoList)

        for (let i = 0; i < todoList.length; i++) {
            window.localStorage.setItem(`${i}`, `{ "id": ${todoList[i].id}, "name": "${todoList[i].name}", "active": ${todoList[i].active}}`)
        }
    }, [filter, todoList])

    useEffect(() => {
        const localLenght = window.localStorage.length
        if(localLenght > 0){
            for (let i = 0; i < localLenght; i++) {
                setTodoList(prev => [...prev, JSON.parse(`${window.localStorage.getItem(`${i}`)}`)])
            }
        }
    }, [])

    return (
        <div className="app-container">
            <h1 className="app-title">
                <div className="logo-img"></div>
                Мои задачи
            </h1>
            
            {/* Форма добавления задачи */}
            <TodoForm formSubmitEvent={handleSubmit} inputChangeEvent={handleChange} data={todoItem}/>
            
            {/* Кнопки фильтрации */}
            <TodoBar filter={filter} setFilterEvent={handleFilters} />
            
            {/* Список задач */}

            {filtTodoList.length > 0
                ? <TodoList inputChangeEvent={handleActive} todoDeleteEvent={handleDelete} data={filtTodoList} />
                : <p className="empty-list">Задачи отсутствуют</p>}
            
        </div>
    )
}

export default App

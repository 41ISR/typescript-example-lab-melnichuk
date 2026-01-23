import type { TFilter } from "../App"

interface IFilter {
    filter: TFilter,
    setFilterEvent: (type: TFilter) => void
}

export const TodoBar = ({setFilterEvent, filter}: IFilter) => {

    return (
        <div className="filter-buttons">
            <button onClick={() => setFilterEvent('')} className={`btn btn-filter ${filter == '' ? 'active' : ''}`}>
                Все
            </button>
            <button onClick={() => setFilterEvent('active')} className={`btn btn-filter ${filter == 'active' ? 'active' : ''}`}>
                Активные
            </button>
            <button onClick={() => setFilterEvent('done')} className={`btn btn-filter ${filter == 'done' ? 'active' : ''}`}>
                Завершённые
            </button>
        </div>
    )
}
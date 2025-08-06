import React from 'react';
import Task from './Task/Task';
import { useContext, useState } from 'react';
import TaskContext from '../context/TaskContext';
function AllTask() {
    const { tasks } = useContext(TaskContext);
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    // Filtering logic
    let filteredTasks = tasks.filter(task => {
        const matchCategory = filterCategory === 'all' || task.category === filterCategory;
        const matchStatus = filterStatus === 'all' || (filterStatus === 'completed' ? task.completed : !task.completed);
        const matchSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.description.toLowerCase().includes(search.toLowerCase());
        return matchCategory && matchStatus && matchSearch;
    });

    // Pagination logic
    const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
    const paginatedTasks = filteredTasks.slice((page - 1) * itemsPerPage, page * itemsPerPage);

    return (
        <div className="p-4 bg-white rounded shadow-md max-w-2xl mx-auto mt-4">
            <div className="flex flex-wrap gap-2 mb-4 items-center justify-between">
                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1); }}
                    className="border border-gray-300 rounded px-2 py-1 w-40"
                />
                <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setPage(1); }} className="border border-gray-300 rounded px-2 py-1">
                    <option value="all">All Categories</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="other">Other</option>
                </select>
                <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }} className="border border-gray-300 rounded px-2 py-1">
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="active">Active</option>
                </select>
                <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setPage(1); }} className="border border-gray-300 rounded px-2 py-1">
                    <option value={5}>5 per page</option>
                    <option value={10}>10 per page</option>
                </select>
            </div>
            <div>
                {paginatedTasks.length !== 0 ? (
                    paginatedTasks.map((task, index) => (
                        <Task
                            key={index + (page-1)*itemsPerPage}
                            task={task}
                            id={index + (page-1)*itemsPerPage}
                        />
                    ))
                ) : (
                    <h1 className="text-center text-gray-500">No Task Found</h1>
                )}
            </div>
            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-2 mt-4">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="px-3 py-1 rounded bg-blue-500 text-white disabled:bg-gray-300"
                >Prev</button>
                <span>Page {page} of {totalPages}</span>
                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages || totalPages === 0}
                    className="px-3 py-1 rounded bg-blue-500 text-white disabled:bg-gray-300"
                >Next</button>
            </div>
        </div>
    );
}

export default AllTask;
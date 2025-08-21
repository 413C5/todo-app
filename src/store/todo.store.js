import { Todo } from '../todos/models/todo.model';

export const Filters = {
    All: 'all',
    Completed: 'Completed',
    Pending: 'Pending'
};

const state = {
    todos: [
        new Todo('Piedra del alma'),
        new Todo('Piedra de la mente'),
        new Todo('Piedra del poder'),
        new Todo('Piedra del tiempo'),
        new Todo('Piedra de la realidad'),
        new Todo('Piedra del espacio')
    ],
    filter: Filters.All //Permite tener las opciones centralizadas
};

const initStore = () => {
    loadStore();
    console.log('Init store');
}

const loadStore = () => {
    if (!localStorage.getItem('state')) { //Checa si existe 
        return;
    }

    const { todos = [], filter = Filters.All } = JSON.parse(localStorage.getItem('state'));
    state.todos = todos;
    state.filter = filter;
}

const saveStateToLocalStorage = () => {
    localStorage.setItem('state', JSON.stringify(state));
}

const getTodos = (filter = Filters.All) => { //Que todos se van a mostrar con el filtro
    switch (filter) {
        case Filters.All:
            return [...state.todos];
        case Filters.Completed:
            return state.todos.filter(todo => todo.done);
        case Filters.Pending:
            return state.todos.filter(todo => !todo.done);
        default:
            throw new Error(`Opcion ${filter} no valida`);
    }
}

/**
 * 
 * @param {String} descripcion 
 */
const addTodo = (descripcion) => {
    if (!descripcion) throw new Error('Hace falta la descripción');
    state.todos.push(new Todo(descripcion));

    saveStateToLocalStorage();
}

/**
 * 
 * @param {String} todoId Id tarea
 */
const toggleTodo = (todoId) => {
    if (!todoId) throw new Error('Hace falta el Id de la tarea');

    state.todos = state.todos.map(todo => {
        if (todo.id === todoId) {
            todo.done = !todo.done;
        }
        return todo;
    });

    saveStateToLocalStorage();
}

/**
 * 
 * @param {String} todoId 
 */
const deleteTodo = (todoId) => {
    if (!todoId) throw new Error('Hace falta el Id de la tarea');

    state.todos = state.todos.filter(todo => todo.id !== todoId);

    saveStateToLocalStorage();

}

const deleteCompleted = () => {

    state.todos = state.todos.filter(todo => !todo.done);

    saveStateToLocalStorage();
}

/**
 * 
 * @param {Filters} newFilter 
 */
const setFilter = (newFilter = Filters.All) => { //Si no se recibe un filter recibe el "All" por defecto

    state.filter = newFilter;

    saveStateToLocalStorage();
}

const getCurrentFilter = () => { //Protege el acceso al filter
    return state.filter;
}

export default {
    initStore,
    loadStore,
    getTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    deleteCompleted,
    setFilter,
    getCurrentFilter
}
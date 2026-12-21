interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

const todos: Todo[] = [
    {
        id: 1,
        title: "Learn TypeScript",
        completed: false
    },
    {
        id: 2,
        title: "Build a React app",
        completed: false
    },
    {
        id: 3,
        title: "Write unit tests",
        completed: false
    },
]


const newTodo: Todo = {
    id: 4,
    title: "Deploy to production",
    completed: false
}

export function createTodos({newTodo}: {newTodo: Todo}){
    return [...todos, newTodo]; 
}


export function getTodos(): Todo[] {
    return todos;
}


export function updateTodo(id: number, updatedTodo: Partial<Todo>): Todo[] {
    return todos.map(todo=> todo.id === id ? {...todo, ...updatedTodo} : todo);

}

export function deleteTodo(id: number): Todo[] {
    return todos.filter(todo => todo.id !== id);
}
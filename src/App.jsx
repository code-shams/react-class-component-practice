import { Component } from "react";

class App extends Component {
    state = {
        todos: ["default"],
    };

    handleSubmit = (e) => {
        e.preventDefault();
        const newTask = e.target.task.value;
        const allTasks = [...this.state.todos, newTask];
        this.setState({ todos: allTasks });
    };

    handleDelete = (todo) => {
        const allTodos = this.state.todos;
        const filteredTodos = allTodos.filter((task) => task !== todo);
        this.setState({ todos: filteredTodos });
    };

    render() {
        return (
            <ClassInput
                onSubmit={this.handleSubmit}
                onDelete={this.handleDelete}
                todos={this.state.todos}
            ></ClassInput>
        );
    }
}

class ClassInput extends Component {
    render() {
        return (
            <>
                <div>
                    <h1>Add Task</h1>
                    <form onSubmit={this.props.onSubmit}>
                        <input
                            name="task"
                            placeholder="enter task name:"
                            type="text"
                        />
                        <button>Submit</button>
                    </form>
                </div>
                <section>
                    <h1>All tasks</h1>
                    <ul>
                        {this.props.todos.map((todo) => {
                            return (
                                <li>
                                    {todo}
                                    <button
                                        onClick={() =>
                                            this.props.onDelete(todo)
                                        }
                                    >
                                        Delete
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </>
        );
    }
}

export default App;

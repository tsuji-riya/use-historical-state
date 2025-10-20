import type {FC} from "react";
import type {Todo} from "./types.ts";

export const TodoPanel: FC<{todos: Todo[], onChange: (todo: Todo[]) => void}> = ({todos, onChange}) => {

  const toggleTodo = (index: number) => {
    const newTodos = todos.slice();
    newTodos[index] = {
      ...newTodos[index],
      done: !newTodos[index].done
    };
    onChange(newTodos);
  }

  return (
    <>
      <ol>
        {todos.map((todo, index) => (
          <li key={index}>
            <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(index)}/>
          </li>
        ))}
      </ol>
    </>
  )
}
import { ListTodo, Plus } from "lucide-react";
import "./App.css";
import { useEffect, useState } from "react";
import AddToDo from "./component/AddToDo";
import TodoList from "./component/TodoList";
import { ToastContainer } from "react-toastify";
import { useSearchTodoMutation } from "./redux/todoApi";
import SearchToDo from "./component/SearchToDo";

function App() {
  const [showAddToDo, setShowAddToDo] = useState(false);
  const [showSearchTodo, setShowSearchTodo] = useState(false);
  const [searchTodo] = useSearchTodoMutation();
  const [data, setData] = useState({});
  const handleChange = async (e) => {
    console.log(e.target.value);
    const response = await searchTodo(e.target.value);
    console.log(response);
    setData(response?.data?.data);
    setShowSearchTodo(true);
  };
  return (
    <>
      <ToastContainer />
      <div className="flex  items-center justify-center  min-h-svh">
        <div className="flex relative items-center  flex-col p-6 container   h-fit w-94 gap-8 rounded-xl">
          <div className="flex items-center cursor-pointer justify-evenly w-full text-white hover:text-indigo-600 transition-all delay-100 duration-100 ">
            <h1 className="font-bold text-3xl ">To-Do List</h1>
            <ListTodo className="" />
          </div>
          <div className="flex items-center justify-between w-full">
            <div className="relative flex items-center  justify-center">
              <input
                id="todoName"
                type="text"
                className="add-todo-input"
                onChange={handleChange}
              />
              <label className="placeholder">Search Todo Name</label>
            </div>
            <div className="flex flex-col gap-2 items-center justify-center text-white">
              <label className="text-xs">Add To-do</label>
              <button
                onClick={() => setShowAddToDo(!showAddToDo)}
                className="border-none shadow-xs shadow-indigo-400 p-2 rounded-[50%] hover:bg-indigo-400 transition-all ease-in-out delay-200  focus:shadow-white hover:text-white cursor-pointer"
              >
                <Plus />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center w-full z-99">
            <AddToDo
              showAddToDo={showAddToDo}
              setShowAddToDo={setShowAddToDo}
            />
          </div>
          <div className="flex items-center justify-center w-full z-99">
            <SearchToDo
              showSearchTodo={showSearchTodo}
              setShowSearchTodo={setShowSearchTodo}
              todo={data}
            />
          </div>

          <div className="flex w-full">
            <TodoList />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

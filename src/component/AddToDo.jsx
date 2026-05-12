import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAddTodoMutation } from "../redux/todoApi";
import { toast } from "react-toastify";

const AddToDo = ({ showAddToDo, setShowAddToDo }) => {
  const [todo, setTodo] = useState({});
  const [addTodo] = useAddTodoMutation();
  const [errorMessage, setErrorMessage] = useState(null);
  const handleChange = (e) => {
    setTodo({ ...todo, [e.target.id]: e.target.value });
  };

  const handleSubmit = async () => {
    // console.log(todo);
    setErrorMessage(null);
    const response = await addTodo(todo);
    setErrorMessage(response?.error?.data.exception.message);

    response?.data != null
      ? toast.success(response?.data?.data, { position: "bottom-center" })
      : console.log(response);
  };
  useEffect(() => {
    // console.log(errorMessage);
    if (
      errorMessage != null &&
      !errorMessage.todoName &&
      !errorMessage.todoDescription
    ) {
      toast.error(`${errorMessage}`, {
        position: "bottom-center",
      });
    }
    if (errorMessage?.todoName != null) {
      toast.error(`${errorMessage.todoName}`, {
        position: "bottom-center",
      });
    }
    if (errorMessage?.todoDescription != null) {
      toast.error(`${errorMessage.todoDescription}`, {
        position: "bottom-center",
      });
    }
  }, [errorMessage]);
  return (
    <>
      {showAddToDo ? (
        <>
          <div className="absolute top-[3px]  left-[-110%] rounded-xl container ">
            <div className="flex  relative items-start   p-12 flex-col justify-center w-full gap-4">
              <X
                onClick={() => setShowAddToDo(!showAddToDo)}
                className="absolute top-2.5 right-2.5 hover:opacity-90 opacity-40 delay-150 ease-in-out transition-all cursor-pointer"
                stroke="red"
              />
              <div className="flex items-center justify-center text-2xl text-white">
                Add To-Do
              </div>
              <div className="relative flex items-center  justify-center">
                <input
                  id="todoName"
                  type="text"
                  className="add-todo-input"
                  onChange={handleChange}
                />
                <label className="placeholder">Todo Name</label>
              </div>
              <div className="relative flex items-center justify-center">
                <input
                  id="todoDescription"
                  type="text"
                  className="add-todo-input"
                  onChange={handleChange}
                />
                <label className="placeholder">Todo Description</label>
              </div>
              <button
                onClick={handleSubmit}
                className="py-2 px-4 border-none outline-none bg-indigo-300 rounded-2xl  hover:opacity-45 delay-150 ease-linear cursor-pointer text-white"
              >
                Submit
              </button>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default AddToDo;

import { Trash2 } from "lucide-react";
import { todoApi, useDeleteTodoByIdMutation } from "../redux/todoApi";
import { toast } from "react-toastify";

const TodoCard = ({ todo }) => {
  const [deleteTodo] = useDeleteTodoByIdMutation(todoApi);
  const handleDeleteClick = async (id) => {
    const response = await deleteTodo(id);
    response?.data != null
      ? toast.warning(response?.data?.data, { position: "bottom-center" })
      : console.log(response);

    response?.error?.data?.exception?.message != null
      ? toast.error(response?.error?.data?.exception?.message, {
          position: "bottom-center",
        })
      : console.log(response);
  };
  // console.log(todo);
  return (
    <div className="flex text-white flex-col truncate items-start w-full justify-start p-3 gap-2">
      <div className="flex items-center justify-between w-full">
        <h4 className="text-rose-400 font-bold">{todo?.todoName} </h4>
        <button className="border-none shadow-xs shadow-indigo-400 p-2 rounded-[50%] hover:bg-indigo-400 transition-all ease-in-out delay-200  focus:shadow-white hover:text-white cursor-pointer">
          <Trash2
            onClick={() => {
              handleDeleteClick(todo?.id);
            }}
          />
        </button>
      </div>

      <span className="text-md italic">{todo?.todoDescription}</span>
    </div>
  );
};

export default TodoCard;

import { X } from "lucide-react";
import TodoCard from "./TodoCard";

const SearchToDo = ({ showSearchTodo, setShowSearchTodo, todo }) => {
  return (
    <>
      {showSearchTodo ? (
        <>
          <div className="absolute top-[3px]  right-[-110%] rounded-xl container ">
            <div className="flex  relative items-start   p-12 flex-col justify-center w-full gap-4">
              <X
                onClick={() => setShowSearchTodo(!showSearchTodo)}
                className="absolute top-2.5 right-2.5 hover:opacity-90 opacity-40 delay-150 ease-in-out transition-all cursor-pointer"
                stroke="red"
              />
              <TodoCard key={todo?.id} todo={todo} />
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default SearchToDo;

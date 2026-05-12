import { useEffect } from "react";
import { useGetTodoListQuery } from "../redux/todoApi";
import Loading from "./Loading";
import TodoCard from "./TodoCard";

const TodoList = () => {
  const { isLoading, data } = useGetTodoListQuery();

  //console.log(data);
  return (
    <div className="flex items-center flex-col justify-center w-full gap-4">
      {isLoading ? (
        <>{<Loading />}</>
      ) : (
        <>
          {data?.data.map((todo) => {
            return <TodoCard key={todo?.id} todo={todo} />;
          })}
        </>
      )}
    </div>
  );
};

export default TodoList;

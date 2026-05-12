import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="absolute top-[50%] left-[50%] ">
      <Loader2
        className="animate-spin transition-all duration-200 delay-200 "
        size={32}
        stroke="white"
      />
    </div>
  );
};

export default Loading;

import { RefreshCcw } from "lucide-react";

const GenerateButton = ({
  generate,
}) => {
  return (
    <button
      onClick={generate}
      className="
        w-full
        py-5
        rounded-3xl
        mb-8
        bg-gradient-to-r
        from-green-400
        to-emerald-500
        text-black
        text-2xl
        font-bold
        flex
        items-center
        justify-center
        gap-3
        hover:scale-[1.02]
        active:scale-[0.98]
        shadow-lg
        shadow-green-500/30
      "
    >
      <RefreshCcw />
      Generate Password
    </button>
  );
};

export default GenerateButton;
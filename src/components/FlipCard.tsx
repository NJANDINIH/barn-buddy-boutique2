import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FlipCard = ({ front, back, height = "h-64" }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`relative w-full ${height} cursor-pointer`}
      onClick={() => setFlipped(!flipped)}
      style={{ perspective: "1000px" }}
    >
      {/* FLIP CONTAINER */}
      <div
        className={`
          relative w-full h-full transition-transform duration-700 
          ${flipped ? "rotate-y-180" : ""}
        `}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT SIDE */}
        <div
          className="
            absolute inset-0 rounded-xl shadow-lg p-6 bg-white 
          "
          style={{ backfaceVisibility: "hidden" }}
        >
          {front}

          {/* ARROW */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-green-600 animate-bounce">
            <ChevronDown className="w-7 h-7" />
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="
            absolute inset-0 rounded-xl shadow-lg p-6 bg-green-600 text-white 
            rotate-y-180
          "
          style={{ backfaceVisibility: "hidden" }}
        >
          {back}
        </div>
      </div>
    </div>
  );
};

export default FlipCard;

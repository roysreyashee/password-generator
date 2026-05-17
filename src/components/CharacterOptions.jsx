export const CharacterOptions = ({
  options,
  setOptions,
}) => {

  // Character cards data
  const cards = [
    {
      key: "uppercase",
      label: "Uppercase",
      icon: "Aa",
    },
    {
      key: "lowercase",
      label: "Lowercase",
      icon: "aa",
    },
    {
      key: "numbers",
      label: "Numbers",
      icon: "123",
    },
    {
      key: "symbols",
      label: "Symbols",
      icon: "!@#",
    },
  ];

  // Toggle option function
  const toggleOption = (key) => {

    setOptions((prev) => ({
      ...prev,

      // Toggle clicked option
      [key]: !prev[key],
    }));
  };

  return (
    <div className="grid md:grid-cols-4 gap-5 mb-8">

      {cards.map((card) => (

        <div
          key={card.key}

          // Click handler
          onClick={() =>
            toggleOption(card.key)
          }

          className={`
            glass-card
            rounded-3xl
            p-8
            cursor-pointer
            border
            transition-all
            duration-300

            ${
              options?.[card.key]
                ? `
                  border-green-400
                  shadow-lg
                  shadow-green-500/20
                  scale-[1.02]
                  bg-green-500/10
                `
                : `
                  border-white/10
                  hover:border-green-400/40
                `
            }
          `}
        >

          {/* Icon */}
          <h2 className="
            text-4xl
            text-green-400
            font-bold
            mb-4
          ">
            {card.icon}
          </h2>

          {/* Label */}
          <p className="text-lg">
            {card.label}
          </p>

        </div>
      ))}
    </div>
  );
};


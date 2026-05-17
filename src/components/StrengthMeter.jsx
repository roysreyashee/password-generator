export const StrengthMeter = ({strength}) => {

    return(
        <div className="glass-card rounded-3xl p-6 mb-8">
      <div className="flex justify-between mb-5">
        <h2 className="text-2xl font-semibold">
            Password Strength
        </h2>

        <span className="text-green-400 text-xl">
            {strength.label}
        </span>
        </div>

        <div className="flex gap-2">
                {[1,2,3,4,5].map((bar) => (

                        <div
                        key={bar}
                        className={
                            `
                            h-3
                            flex-1
                            rounded-full
                            ${bar <= strength.bars ?
                                "bg-green-400"
                                : "bg-white/10"
                            }
                            `
                        }
                        />
                )
                )}
        </div>
        </div>
    )
}
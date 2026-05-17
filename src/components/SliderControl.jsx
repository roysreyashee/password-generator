export const SliderControl = ({length, setLength}) => {

    return(
       <div className="glass-card rounded-3xl p-6 mb-8">
            <div className="flex justify-between mb-5">
                <h2 className="text-2xl font-semibold">Password Length</h2>

                <span className="text-green-400 text-2xl">
                    {length}
                </span>
            </div>

            <input
                type="range"
                min="4"
                max="32"
                value={length}
                onChange={(e) => setLength(e.target.value)}
            />

       </div>
    )
}
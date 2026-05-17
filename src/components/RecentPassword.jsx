export const RecentPasswords = ({recentPasswords}) => {

    return(
        <div className="glass-card rounded-3xl p-6">
            <div className="text-xl font-semibold mb-5">
                Recent Passwords
            </div>

            <div className="flex flex-wrap gap-4">
                {recentPasswords.map((pass, index) => (
                    <div
                        key={index}
                        className=" bg-white/5
              border border-white/10
              rounded-2xl
              px-4
              py-3
              text-green-400"
                    >{pass}</div>
                ))

                }

            </div>

        </div>
    )
}
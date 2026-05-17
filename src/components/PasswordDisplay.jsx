import { useState } from "react"
import { Copy, Check} from "lucide-react";
export default function PasswordDisplay({ password }) {

    //state to track whether password is copied 
    const [copied, setCopied] = useState(false);

    //function to copy password 
    const handleCopy = async () => {
        //Copying password to clipboard
        await navigator.clipboard.writeText(password);

        //Setting copied state to true 
        setCopied(true);

        //reset copied state after 1.5 seconds
        setTimeout(() => {
            setCopied(false);
        }, [1500])


    }

    return (
        <div className="glass-card rounded-3xl p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-5">
                Generated Password
            </h2>
            {/* Password Input + Copy button */}
            <div className="flex gap-4">
                {/* Password display input */}
                <input
                    type="text"
                    value={password}
                    readOnly
                    className="flex-1
                                bg-white/5
                                border
                                border-white/10
                                rounded-2xl
                                px-5
                                py-5
                                text-3xl
                                text-green-400  
                                outline-none"
                />

                <button
                onClick={handleCopy}
                className="
                px-8
            rounded-2xl
            bg-gradient-to-r
            from-green-400
            to-emerald-500
            text-black
            font-bold
            hover:scale-105
            active:scale-95
            flex
            items-center
            justify-center
                "
                >
                    {copied ? (
                        <Check/>)
                        : 
                        (<Copy/>  )  
                }
                </button>

            </div>

            {copied && (
                <p className="text-green-400 mt-4">
                    "Password copied successfully!"
                </p>
            )
            }
        </div>
    )
}
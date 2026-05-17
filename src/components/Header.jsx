import { Shield } from "lucide-react"
import {motion} from "framer-motion";
export  const Header = () => {
    return(
        <motion.div
        initial={{opacity:0 , y: -40}}
        animate={{opacity:1, y:0}}
        className="text-center mb-14"
        >
            <div className="flex justify-center mb-5">
                <div className="p-5 rounded-full border border-green-500/30 bg-green-500/10">
                <Shield size={60} className="text-green-400"/>
                </div>
            </div>
            <h1 className="text-6xl font-bold">
                Password{" "}
                <span className="text-green-400">
                    Generator
                </span>
            </h1>

            <p className="text-gray-400 mt-5 text-lg">
                Generate strong, secure passwords
                instantly.
            </p>
        </motion.div>
    )
}
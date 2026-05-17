import { use, useEffect, useState } from "react";
import { generatePassword } from "./utils/generatePassword";
import { Header } from "./components/Header";
import PasswordDisplay from "./components/PasswordDisplay";
import { CharacterOptions } from "./components/CharacterOptions";
import { SliderControl } from "./components/SliderControl";
import { StrengthMeter } from "./components/StrengthMeter";
import { passwordStrength } from "./utils/calculateLength";
import GenerateButton from "./components/GenerateButton";
import { RecentPasswords } from "./components/RecentPassword";

export default function App() {

  //state to store password 
  const [password, setPassword] = useState("");

  //state for password length slider 
  const [length, setLength] = useState(16);

  //state to store recently generated passwords
  const [recentPasswords, setRecentPasswords] = useState([]);

  //State to manage checkbox or card options
  const [options, setOptions] = useState(
    {
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    }
  )

  //function to generate a new password 
  const generate = () => {

    const newPassword = generatePassword(
      {
        length,
        ...options
      }
    )
    setPassword(newPassword);

    //Adding new password to recent passwords' list
    //Keeping only latest 5 passwords
    const updated = [
      newPassword,
      ...recentPasswords,
    ].slice(0,5)

    //updating recent password state
    setRecentPasswords(updated);

    //Saving recent passwords in localStorage 
    localStorage.setItem(
      "recentPasswords",
      JSON.stringify(updated)
    )
  }

  //runs once when the component loads 
  useEffect(() => {

    //Generate password initially
    generate()

    //fetch saved passwords from localstorage 
    const saved = JSON.parse(localStorage.getItem("recentPasswords")) || [];

    //update recent password state
    setRecentPasswords(saved)

  }, [])

  return(
    <div className="min-h-screen justify-center flex items-center p-6">
        <div className="
          w-full
          max-w-5xl
          rounded-[40px]
          glass-card
          p-8
          shadow-[0_0_80px_rgba(0,255,140,0.15)]
        ">
          {/* Header Section */}
          <Header/>

          {/* Password Display section */}
          <PasswordDisplay
          password={password}
          />

          {/* Slider Control */}
          <SliderControl
          length={length}
          setLength={setLength}
          />

            {/* Character selection card */}
          <CharacterOptions
          options= {options}
          setOptions={setOptions}
          />

          <StrengthMeter 
          strength={passwordStrength(password)}
          />

          <GenerateButton
            generate={generate}
          />

          <RecentPasswords
           recentPasswords={recentPasswords}
          />

        </div>
    </div>
  )

}
import { useCallback, useState,useEffect,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [includeCharacter, setIncludeCharacter] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumber) str += "0123456789";
    if (includeCharacter) str += "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";
    for (let index = 1; index <= length; index++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, includeNumber, includeCharacter, setPassword]); 

  const copyToClipboard= useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{passwordGenerator()},[length,includeCharacter,includeNumber,passwordGenerator])
  
  return (
    <>
      <div className="text-center font-bold w-full max-w-md mx-auto shadow-md rounded-xl px-4 py-3 my-8 text-yellow-600 bg-gray-800">
        <h1 className="text-white text-center font-bold my-4 text-2xl">
          Password Generator
        </h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 mx-2 bg-white rounded-xl"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button className="outline-none bg-orange-400 text-white p-2 rounded-xl"
          onClick={copyToClipboard}
          >
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={50}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length : {length}</label>
          </div>
          <div className="flex item-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={includeNumber}
              id="numberInput"
              onChange={() => {
                setIncludeNumber((prev) => !prev);
              }}
            />
            <label>Numbers</label>
          </div>
          <div className="flex item-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={includeCharacter}
              id="numberInput"
              onChange={() => {
                setIncludeCharacter((prev) => !prev);
              }}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

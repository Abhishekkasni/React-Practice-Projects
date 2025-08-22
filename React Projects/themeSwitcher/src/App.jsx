import { useEffect, useState } from 'react'
import './App.css'
import { ThemeContextProvider } from './context/theme'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'

function App() {
  const [themeMode, setThemeMode] = useState(localStorage.getItem("theme") || "light")
  // const lightTheme = () => {
  //   setThemeMode("light")
  // }
  // const darkTheme = () =>{
  //   setThemeMode("dark")
  // }
  const theme = ()=>{
    setThemeMode(prev => (prev === "light" ? "dark" : "light"))
  }
  useEffect(() => {
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(themeMode)
    localStorage.setItem("theme", themeMode)
  },[themeMode])

  return (
    <ThemeContextProvider value={{themeMode ,theme}}>
    <div className='bg-pink-300 text-gray-900 text-3xl text-center p-5 dark:text-pink-300 dark:bg-gray-900'>Theme Switcher App</div>
      
    <div className="flex flex-wrap min-h-screen items-center dark:bg-gray-800">
                    <div className="w-full ">
                        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                            <ThemeBtn/>
                        </div>

                        <div className="w-full max-w-sm mx-auto">
                            <Card/>
                        </div>
                    </div>
      </div>

    </ThemeContextProvider>
  )
}

export default App

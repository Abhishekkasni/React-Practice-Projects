import './App.css'
import Login from './context/components/Login'
import Profile from './context/components/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {


  return (
    <>
     <UserContextProvider>
      <Login/>
      <br/>
      <Profile/>
     </UserContextProvider>
    </>
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './Layout.jsx'
import { About, Home, ContactMe,User, Github } from './components/index.js'
import { gitHubInfoLoader } from './components/Github/Github.jsx'

// const router = createBrowserRouter([{
//   path:'/',
//   element: <Layout/>,
//   children:[
//     {
//       path:"",
//       element:<Home/>
//     },
//     {
//       path:"about",
//       element:<About/>
//     },
//     {
//       path:"contactus",
//       element:<ContactUs/>
//     },
//   ]
// }])


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contactme' element={<ContactMe/>}/>
      <Route path='user/:userID' element={<User/>}/>
      <Route loader={gitHubInfoLoader} path='github' element={<Github/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

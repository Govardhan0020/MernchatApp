import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import {Navigate, Route, Routes} from "react-router-dom"
import { Toaster } from "react-hot-toast";
import { useAuthContext } from './context/AuthContext';


export default function App() {
  const { authUser } = useAuthContext()
  return (
    <div className=' p-4 h-screen flex items-center justify-center  ' >
    <Routes>
    {/* <Route index path="/" element={  <Home />   } /> */}
    <Route index path="/" element={ authUser ? <Home /> : <Navigate to={"/login"} />  } />
    <Route  path="/login" element={ authUser ? <Navigate to="/" /> : <Login /> } />
    <Route  path="/signup" element={ authUser ? <Navigate to="/" /> :  <Signup /> } />
    
    </Routes>
    <Toaster />
    
      </div>
  )

  

  
}

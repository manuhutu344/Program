import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {

  return (
    <>
    <ToastContainer />
     <Routes>
        <Route path="/login" element={<Login />} />
     </Routes>
    </>
  )
}

export default App

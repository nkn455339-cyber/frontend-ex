import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Robi from './Components/Robi'
import Beast from './Components/Beast'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Dew from './Pages/Dew'
import Form from './Components/Form'
import Add from './Pages/Add'
import { ToastContainer, toast } from 'react-toastify';
import Edit from './Pages/EditForm'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ToastContainer />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dew/>}></Route>
            <Route path="/add" element={<Add/>}></Route>
            <Route path="/edit/:id" element={<Edit/>}></Route>
            </Routes>
        </BrowserRouter>
      </div>
      
    </>
  )
}
import EditForm from './Pages/EditForm'

export default App

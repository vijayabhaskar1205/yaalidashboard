import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './component/dashboard'
import Tasks from './component/Tasks'


function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/task' element={<Tasks/>}/>
    
      
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Tasks from './component/Tasks'
import Dashboard1 from './component/Dashboard1'


function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Dashboard1/>}/>
      <Route path='/task' element={<Tasks/>}/>
    
      
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

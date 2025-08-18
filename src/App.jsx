import './App.css'
import Board from './components/Board'
import Classroom from './components/Classroom'
import { Route, Routes} from 'react-router-dom'
import Create from './components/Create'


function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Classroom/>} />
      <Route path='/create' element={<Create/>} />
    </Routes>
      
      
    </>
  )
}

export default App

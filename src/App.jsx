
import './App.css'
import DrawingApp from './pages/DrawingApp'
import { Route, Routes } from 'react-router-dom'
import SignatureBoard from './pages/SignatureBoard'
import LeatherSignatureBoard from './pages/LeatherSignatureBoard'

function App() {
 

  return (
    <>
    <Routes>
      <Route path='/' element={<DrawingApp/>}/>
      <Route path='/wall' element={<SignatureBoard/>}/>
      <Route path='/leather' element={<LeatherSignatureBoard/>}/>
      </Routes>
    </>
  )
}

export default App

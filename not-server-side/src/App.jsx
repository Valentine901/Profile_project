import './App.css'
import { Routes, Route} from "react-router-dom"

import Profile from './Profile'
import NotFound from './NotFound'


function App(){
  return (
    <div>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
   </div>
  )
}

export default App
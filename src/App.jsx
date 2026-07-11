import Button from './Button';
import Dashboard from './Dashboard';
import Voice from './Voice';
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
 

  return (

    <BrowserRouter>
    <Routes>
      <Route path="/"element={<Dashboard/>}/>
      <Route path="/voice"element={<Voice/>}/>
      <Route path="/button"element={<Button/>}/>

    </Routes>
    </BrowserRouter>
    
      
  )
}

export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PlantRegister from './pages/plant/PlantRegister';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/register-plant' element={<PlantRegister />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

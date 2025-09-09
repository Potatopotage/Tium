import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import PlantRegister from './pages/plant/PlantRegister';
import DefaultLayout from './layout/DefaultLayout';
import HomeLayout from './layout/HomeLayout';
import HeaderOnlyLayout from './layout/HeaderOnlyLayout';
import IndexPage from './pages/advice';

/*
<HomeLayout> : 홈 헤더가 필요한 경우 (푸터O) - 기본 정렬
<DefaultLayout> : 기본 헤더가 필요한 경우 (푸터x) - 중앙 정렬
<HeaderOnlyLayout> : 기본 헤더가 필요한 경우 (푸터O) - 중앙 정렬
*/

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path='/'
            element={
              <HomeLayout>
                <Home />
              </HomeLayout>
            }
          />
          <Route path='/register-plant' element={<PlantRegister />} />
          <Route path='/ai-recommend' element={<IndexPage />} />
        </Routes>

        {/* Auth 관련 라우터 */}
        <Routes>
          <Route
            path='/login'
            element={
              <HeaderOnlyLayout>
                <Login />
              </HeaderOnlyLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

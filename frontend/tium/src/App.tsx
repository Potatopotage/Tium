import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import SignUP from './pages/Auth/SignUp';
import FarmList from './pages/farm/FarmList';
import PlantRegister from './pages/plant/PlantRegister';
import MyPage from './pages/user/MyPage';
// import DefaultLayout from './layout/DefaultLayout';
import HomeLayout from './layout/HomeLayout';
import HeaderOnlyLayout from './layout/HeaderOnlyLayout';
import IndexPage from './pages/advice';

/*
<HomeLayout> : 홈 헤더가 필요한 경우 (푸터O)
<DefaultLayout> : 기본 헤더가 필요한 경우 (푸터x) 
<HeaderOnlyLayout> : 기본 헤더가 필요한 경우 (푸터O)

centered : 중앙 정렬이 필요할 경우 true 값 설정(기본값 false)
ex) <DefaultLayout centered={true}>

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

          {/* Auth 관련 라우터 */}
          <Route
            path='/login'
            element={
              <HeaderOnlyLayout centered={true}>
                <Login />
              </HeaderOnlyLayout>
            }
          />
          <Route
            path='/signup'
            element={
              <HeaderOnlyLayout>
                <SignUP />
              </HeaderOnlyLayout>
            }
          />

          {/* farm 관련 라우터 */}
          <Route
            path='/farmlist'
            element={
              <HeaderOnlyLayout>
                <FarmList />
              </HeaderOnlyLayout>
            }
          />

          {/* user 관련 라우터 */}
          <Route
            path='/mypage'
            element={
              <HomeLayout>
                <MyPage />
              </HomeLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

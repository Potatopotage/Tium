import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/auth/SignIn';
import SignUP from './pages/auth/SignUp';
import FarmList from './pages/farm/FarmList';
import MyPage from './pages/user/MyPage';
import CropsSelect from './pages/crops/CropsSelect';
import CropRegister from './pages/crops/CropRegister';
import CropDetail from './pages/crops/CropDetail';
import DefaultLayout from './layout/DefaultLayout';
import HomeLayout from './layout/HomeLayout';
import HeaderOnlyLayout from './layout/HeaderOnlyLayout';
import IndexPage from './pages/advice';
import ToastContainer from './components/common/ToastContainer';

/*

  <HomeLayout> : 홈 헤더가 필요한 경우 (푸터O)
  <DefaultLayout> : 기본 헤더가 필요한 경우 (푸터O) 
  <HeaderOnlyLayout> : 기본 헤더가 필요한 경우 (푸터X)

  centered : 중앙 정렬이 필요할 경우 true 값 설정(기본값 false)
  ex) <DefaultLayout centered={true}>

*/

function App() {
  return (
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
        {/* crop(작물) 관련 라우터 */}
        <Route
          path='/farms/:farmId/select-crops'
          element={
            <HeaderOnlyLayout>
              <CropsSelect />
            </HeaderOnlyLayout>
          }
        />
        <Route
          path='/farms/:farmId/register-crop'
          element={
            <HeaderOnlyLayout>
              <CropRegister />
            </HeaderOnlyLayout>
          }
        />
        <Route
          path='/farms/:farmId/crops/:cropId'
          element={
            <DefaultLayout>
              <CropDetail />
            </DefaultLayout>
          }
        />
        <Route path='/ai-recommend' element={<IndexPage />} />

        {/* Auth 관련 라우터 */}
        <Route
          path='/login'
          element={
            <HeaderOnlyLayout centered={true}>
              <SignIn />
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

      {/* 전역 토스트 컨테이너 */}
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;

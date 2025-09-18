import { BrowserRouter, Routes, Route } from 'react-router-dom';
// 레이아웃
import DefaultLayout from './layout/DefaultLayout';
import HomeLayout from './layout/HomeLayout';
import HeaderOnlyLayout from './layout/HeaderOnlyLayout';
import ToastContainer from './components/common/ToastContainer';

// 페이지
import Home from './pages/Home';
import SignIn from './pages/auth/SignIn';
import SignUP from './pages/auth/SignUp';
import FarmList from './pages/farm/FarmList';
import MyPage from './pages/user/MyPage';
import CropsSelect from './pages/crops/CropsSelect';
import CropRegister from './pages/crops/CropRegister';
import CropDetail from './pages/crops/CropDetail';
import IndexPage from './pages/advice';
import CropSurvey from './pages/advice/CropSurvey';
import CropSurveyResult from './pages/advice/CropSurveyResult';
import CropDiagnosis from './pages/crops/CropDiagnosis';
import FarmRegister from './pages/farm/FarmRegister';
import CropDiagnosisResult from './pages/crops/CropDiagnosisResult';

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
        <Route
          path='/farms/:farmId/crops/:cropId/diagnosis'
          element={
            <HeaderOnlyLayout>
              <CropDiagnosis />
            </HeaderOnlyLayout>
          }
        />
        <Route
          path='/farms/:farmId/crops/:cropId/diagnosis/result'
          element={
            <HeaderOnlyLayout>
              <CropDiagnosisResult />
            </HeaderOnlyLayout>
          }
        />

        {/* 추천 관련 페이지 */}
        <Route
          path='/ai-recommend'
          element={
            <HomeLayout>
              <IndexPage />
            </HomeLayout>
          }
        />
        <Route path='/crops-survey' element={<CropSurvey />} />
        <Route
          path='/crop-survey/results'
          element={
            <DefaultLayout>
              <CropSurveyResult />
            </DefaultLayout>
          }
        />

        {/* Auth 관련 페이지 */}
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
        <Route
          path='/register-farm'
          element={
            <HeaderOnlyLayout>
              <FarmRegister />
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

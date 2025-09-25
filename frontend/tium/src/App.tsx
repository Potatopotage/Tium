import { BrowserRouter, Routes, Route } from 'react-router-dom';
// 레이아웃
import DefaultLayout from './layout/DefaultLayout';
import HomeLayout from './layout/HomeLayout';
import HeaderOnlyLayout from './layout/HeaderOnlyLayout';
import ToastContainer from './components/common/ToastContainer';
import ProtectedRoute from './components/common/ProtectedRoute';

// 페이지
import Home from './pages/Home';
import Landing from './pages/Landing';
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
import PwaInstallModal from './components/common/PwaInstallModal';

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
            <ProtectedRoute>
              <HomeLayout>
                <Home />
              </HomeLayout>
            </ProtectedRoute>
          }
        />
        {/* crop(작물) 관련 라우터 */}
        <Route
          path='/farms/:farmId/select-crops'
          element={
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <CropsSelect />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/farms/:farmId/register-crop'
          element={
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <CropRegister />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/farms/:farmId/crops/:cropId'
          element={
            <ProtectedRoute>
              <DefaultLayout>
                <CropDetail />
              </DefaultLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/farms/:farmId/crops/:cropId/diagnosis'
          element={
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <CropDiagnosis />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/farms/:farmId/crops/:cropId/diagnosis/result'
          element={
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <CropDiagnosisResult />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />

        {/* 추천 관련 페이지 */}
        <Route
          path='/ai-recommend'
          element={
            <ProtectedRoute>
              <HomeLayout>
                <IndexPage />
              </HomeLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/crops-survey'
          element={
            <ProtectedRoute>
              <CropSurvey />
            </ProtectedRoute>
          }
        />
        <Route
          path='/crop-survey/results'
          element={
            <ProtectedRoute>
              <DefaultLayout>
                <CropSurveyResult />
              </DefaultLayout>
            </ProtectedRoute>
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
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <FarmList />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/register-farm'
          element={
            <ProtectedRoute>
              <HeaderOnlyLayout>
                <FarmRegister />
              </HeaderOnlyLayout>
            </ProtectedRoute>
          }
        />

        {/* user 관련 라우터 */}
        <Route
          path='/mypage'
          element={
            <ProtectedRoute>
              <HomeLayout>
                <MyPage />
              </HomeLayout>
            </ProtectedRoute>
          }
        />
        <Route path='/welcome' element={<Landing />} />
      </Routes>
      {/* 전역 토스트 컨테이너 */}
      <ToastContainer />
      {/* 전역 Pwa 설치 컨테이너 */}
      <PwaInstallModal />
    </BrowserRouter>
  );
}

export default App;

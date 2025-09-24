import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../../hooks/common/useToast';
import { analyzeCropImage } from '../../api/cropsService';
import Button from '../../components/common/Button';

const CameraIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    className='h-8 w-8 text-white'
  >
    <path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z' />
    <circle cx='12' cy='13' r='3' />
  </svg>
);

const CropDiagnosis = () => {
  const navigate = useNavigate();
  const { farmId, cropId } = useParams();
  const { showWarning, showError, showSuccess } = useToast();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // 작물 상태 진단 버튼 클릭 핸들러
  const handleResultClick = async () => {
    const numFarmId = Number(farmId);
    const numCropId = Number(cropId);

    if (numFarmId && numCropId && capturedImage) {
      setIsAnalyzing(true); // 로딩 시작
      try {
        const response = await analyzeCropImage(
          numFarmId,
          numCropId,
          capturedImage
        );

        if (response.success && response.content?.detections) {
          showSuccess(response.message);

          // ✅ 2. 내용물이 확실히 있을 때만 결과 페이지로 이동합니다.
          navigate(`/farms/${farmId}/crops/${cropId}/diagnosis/result`, {
            state: {
              result: response.content.detections,
              image: capturedImage,
            },
          });
        } else {
          // 성공 응답이지만 내용물이 없는 경우 등 실패 처리
          showError(response.message || '분석 결과를 받아오지 못했습니다.');
        }
      } catch (error) {
        showError('분석 중 오류가 발생했습니다.');
        console.error(error);
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  // 카메라 스트림 요청 함수
  const getCameraStream = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
    } catch (err) {
      console.error('카메라 접근 에러:', err);
      showWarning('카메라를 사용할 수 없습니다. 권한을 확인해주세요.');
      navigate(-1);
    }
  }, [navigate]);

  // 마운트 시 실행
  useEffect(() => {
    getCameraStream();
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [getCameraStream]);

  // 사진 찍기
  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);

      const imageDataUrl = canvas.toDataURL('image/png');
      setCapturedImage(imageDataUrl);

      // 스트림 정지
      stream?.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  // 다시 찍기
  const handleRetake = () => {
    setCapturedImage(null);
    getCameraStream();
  };

  return (
    <div className='flex h-full flex-col items-center justify-center bg-white'>
      {capturedImage ? (
        <div className='relative h-full w-full'>
          <img
            src={capturedImage}
            alt='캡처된 작물 이미지'
            className='h-full w-full object-contain'
          />
          <div className='absolute bottom-0 left-0 flex w-full justify-around gap-4 p-4'>
            <Button
              onClick={handleRetake}
              backgroundColor='#808080'
              disabled={isAnalyzing}
            >
              다시 찍기
            </Button>

            <Button onClick={handleResultClick} disabled={isAnalyzing}>
              AI 분석
            </Button>
          </div>
        </div>
      ) : (
        <div className='relative flex h-full w-full flex-col items-center justify-center'>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className='absolute inset-0 h-full w-full object-cover'
          />

          <div className='relative z-10 flex h-4/5 w-4/5 items-center justify-center rounded-lg border-2 border-dashed border-white p-4'>
            <div className='grid h-full w-full grid-cols-3 grid-rows-3 gap-0 border-white/30'>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className='border border-dashed border-white/20' />
              ))}
            </div>
            <p className='absolute rounded bg-black bg-opacity-50 p-2 text-center text-lg font-semibold text-white'>
              작물을 프레임 안에 맞춰주세요
            </p>
          </div>

          <div className='absolute bottom-10 left-1/2 z-20 -translate-x-1/2'>
            <button
              onClick={handleCapture}
              className='h-20 w-20 rounded-full border-4 border-white bg-white/30'
              aria-label='사진 찍기'
            >
              <CameraIcon />
            </button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className='hidden' />
    </div>
  );
};

export default CropDiagnosis;

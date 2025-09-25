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
    className='h-8 w-8 text-gray-700'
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

        if (response.success && response.content) {
          showSuccess(response.message);

          navigate(`/farms/${farmId}/crops/${cropId}/diagnosis/result`, {
            state: {
              result: response.content.detections,
              solutions: response.content.solutions,
              image: capturedImage,
            },
          });
        } else {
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
        <div className='flex h-full w-full flex-col p-4'>
          <div className='relative flex flex-1 items-center justify-center'>
            <img
              src={capturedImage}
              alt='캡처된 작물 이미지'
              className='max-h-full w-auto rounded-lg object-contain'
            />
          </div>
          {/* 2. 버튼 영역 */}
          <div className='flex w-full shrink-0 justify-around gap-4 pt-4'>
            <Button
              onClick={handleRetake}
              backgroundColor='#808080'
              disabled={isAnalyzing}
              className='flex-1'
            >
              다시 찍기
            </Button>
            <Button
              onClick={handleResultClick}
              disabled={isAnalyzing}
              className='flex-1'
            >
              {isAnalyzing ? '분석 중...' : 'AI 분석'}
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

          <div className='absolute left-1/2 top-6 z-20 w-4/5 max-w-xs -translate-x-1/2 whitespace-pre-line rounded bg-black/60 px-4 py-2 text-center text-sm text-white'>
            열매와 잎이 잘 보이게 찍어주세요
            <br />※ 흐린 사진은 결과가 부정확할 수 있습니다
          </div>

          <div className='relative z-10 flex h-4/5 w-4/5 items-center justify-center rounded-lg border-2 border-dashed border-white p-4'>
            <div className='grid h-full w-full grid-cols-3 grid-rows-3 gap-0 border-white/30'>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className='border border-dashed border-white/20' />
              ))}
            </div>
            {/* <p className='absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black bg-opacity-50 px-3 py-2 text-center text-sm text-white'>
              열매와 잎이 잘 보이도록 촬영해주세요
              <br />
              (사진 품질이 낮으면 결과가 부정확할 수 있습니다)
            </p> */}
          </div>

          <div className='absolute bottom-10 left-1/2 z-30 -translate-x-1/2'>
            <button
              onClick={handleCapture}
              className='h-20 w-20 rounded-full border-4 bg-white'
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

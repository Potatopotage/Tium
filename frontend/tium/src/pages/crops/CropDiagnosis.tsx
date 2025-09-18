import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../../hooks/common/useToast';
import Button from '../../components/common/Button';

const CropDiagnosis = () => {
  const navigate = useNavigate();
  const { farmId, cropId } = useParams();
  const { showWarning } = useToast();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  // 작물 상태 진단 버튼 클릭 핸들러
  const handleResultClick = () => {
    if (farmId && cropId) {
      navigate(`/farms/${farmId}/crops/${cropId}/diagnosis/result`);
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
    <div className='flex h-screen flex-col items-center justify-center bg-black'>
      {capturedImage ? (
        <div className='relative h-full w-full'>
          <img
            src={capturedImage}
            alt='캡처된 작물 이미지'
            className='h-full w-full object-contain'
          />
          <div className='absolute bottom-0 left-0 flex w-full justify-around gap-4 p-4'>
            <Button onClick={handleRetake} backgroundColor='#808080'>
              다시 찍기
            </Button>

            <Button onClick={handleResultClick}>AI 분석</Button>
          </div>
        </div>
      ) : (
        <div className='relative h-full w-full'>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className='h-full w-full object-cover'
          />
          <div className='absolute bottom-10 left-1/2 -translate-x-1/2'>
            <button
              onClick={handleCapture}
              className='h-20 w-20 rounded-full border-4 border-white bg-white/30'
              aria-label='사진 찍기'
            ></button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className='hidden' />
    </div>
  );
};

export default CropDiagnosis;

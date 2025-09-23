import { Link } from 'react-router-dom';

const AddFarmButton = () => {
  return (
    // 추후 농장 추가 설문 페이지로 이동
    <Link to='/register-farm' className='block'>
      <button className='flex w-full items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-green-600'>
        <span className='text-xl'>+</span>
        <span>농장 등록하기</span>
      </button>
    </Link>
  );
};

export default AddFarmButton;

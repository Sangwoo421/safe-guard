import React from 'react';
import Lottie from 'react-lottie';
import animationData from './animation.json'; // Lottie 애니메이션 데이터를 가져옴

const LottieAnimation = () => {
  const defaultOptions = {
    loop: true, // 애니메이션 반복 여부
    autoplay: true, // 페이지 로드 시 자동 재생 여부
    animationData: animationData, // 애니메이션 데이터
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice' // 애니메이션 배율 유지 설정
    }
  };

  return (
    <div className="lottie-container"> {/* 애니메이션 컨테이너 */}
      <Lottie options={defaultOptions} height={636} width={636} />
    </div>
  );
};

export default LottieAnimation;


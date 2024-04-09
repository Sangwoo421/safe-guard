// src/components/Mypage.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction, setUserInfo } from '../redux/action.js';
import LottieAnimation from '../Lottie/LottieAnimation.js';
import animationData from '../Lottie/animation.json';
import '../App.css';
import './Mypage.css';

// eslint-disable-next-line no-restricted-globals
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Mypage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector(state => state.userInfo);

  const handleKakaoLogout = () => {
    dispatch(logoutAction());
    // 필요하다면 로그아웃 처리 후 추가 작업 수행
    navigate('/');
  }; 

  return (
    <div className="Mypage-board">
      <header className="App-header">
        <LottieAnimation
          animationData={animationData}
          style={{ position: 'absolute' }}
        />
        <Link to='/'
          style={{
            position: 'fixed',
            top: '63px',
            left: '87px',
            background: 'transparent',
            border: 'none',
            color: '#fff', // 텍스트 색상 설정 (예: 흰색)
            fontSize: '18px', // 폰트 크기 조정
            cursor: 'pointer', // 마우스 오버 시 커서 변경
            fontWeight: 'bold',
            textDecorationLine: 'none'
          }}>HOME</Link>
        <button onClick={handleKakaoLogout}
          style={{
            position: 'fixed',
            top: '63px',
            right: '60px',
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontSize: '18px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>LOGOUT</button>
        <h2 style={{
          position: 'absolute',
          top: '100px',
          left: '220px',
          fontSize: '40px'
        }}>MYPAGE</h2>
        <p style={{
          position: 'absolute',
          top: '180px',
          left: '220px',
          fontSize: '20px',
          fontWeight: 'bold'
        }}> {userInfo.nickname}님 환영합니다. </p>
      </header>
    </div>
  );
}

export default Mypage;

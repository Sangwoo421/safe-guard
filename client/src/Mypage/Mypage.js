// src/components/Mypage.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction, requestLogout, setUserInfo } from '../redux/action.js';
import LottieAnimation from '../Lottie/LottieAnimation.js';
import animationData from '../Lottie/animation.json';
import '../App.css';
import './Mypage.css';
import axios from 'axios';
// eslint-disable-next-line no-restricted-globals
import { Link, useLocation, useNavigate } from 'react-router-dom';


function Mypage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector(state => state.userInfo);
  const [videos, setVideos] = useState([]);
  const latestVideo = videos[0]; // 최신 비디오
  const otherVideos = videos.slice(1); // 첫 번째를 제외한 나머지 비디오들

  const fetchVideos = async () => {
    const response = await axios.get('/api/upload/videos');
    return response.data;
  };

  useEffect(() => {
    axios.get('/api/upload/videos')
    .then(response => {
      // 서버가 최신순으로 정렬해서 내려준다
      setVideos(response.data);
    })
    .catch(error => {
      console.error('비디오 데이터 가져오기 오류:', error);
    });
}, []);


  const handleKakaoLogout = async () => {
    await requestLogout();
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

         {/* 최신 비디오 렌더링 */}
      {latestVideo && (
        <div style={{ alignItems: 'center', height: '100vh', position: 'absolute', top: '250px', left: '220%', transform: 'translate(-50%, -50%)' }}>
          <video width="320" height="240" controls>
            <source src={`/uploads/${latestVideo}`} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {/* 나머지 비디오들 렌더링 */}
      <div style={{ marginRight: '20px', position: 'absolute', top: '500px', left: '220px' }}>
        {otherVideos.map((video, index) => (
          <video key={index} width="320" height="240" controls>
            <source src={`/uploads/${video}`} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ))}
      </div>
      </header>
    </div>
  );
}

export default Mypage;

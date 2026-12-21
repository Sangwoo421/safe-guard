// MainContent.js
import React, { useState, useEffect, useRef } from 'react';
import LottieAnimation from './Lottie/LottieAnimation.js';
import animationData from './Lottie/animation.json';
import LoginModal from './LoginModal.js';
import servicesImage1 from './Image/특징1.png';
import servicesImage2 from './Image/특징2.jpeg';
import servicesImage3 from './Image/특징3.jpeg';
import servicesImage4 from './Image/특징4.webp';
// eslint-disable-next-line no-restricted-globals
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction, requestLogout, loginAction, setUserInfo } from './redux/action.js';
import './App.css';


function MainContent() {
    const dispatch = useDispatch();
    const isLoggedIn = useSelector(state => state.isLoggedIn);
    console.log('isLoggedIn:', isLoggedIn);

    const userInfo = useSelector(state => state.userInfo);

    const [scrollPosition, setScrollPosition] = useState(0);
    const section0Ref = useRef(null);


    useEffect(() => {
        // eslint-disable-next-line no-restricted-globals
        const searchParams = new URLSearchParams(location.search);
        const loginSuccess = searchParams.get('loggedIn');
        const nickname = searchParams.get('nickname');

        if (loginSuccess === 'true') {
            // 로그인 성공 시 loginAction 디스패치
            dispatch(loginAction());
            dispatch(setUserInfo({ nickname: decodeURIComponent(nickname) }));
        }

        console.log('isLoggedIn:', isLoggedIn);

        const handleScroll = () => {
            setScrollPosition(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
        // eslint-disable-next-line no-restricted-globals
    }, [dispatch, location.search]);


    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    const scrollToSection0 = () => {
        section0Ref.current?.scrollIntoView({
            behavior: 'smooth',
        });
    };

    const [showLogin, setShowLogin] = useState(false);

    const handleKakaoLogout = async () => {
        await requestLogout();
        dispatch(logoutAction()); // 로그아웃 액션 디스패치
    };

    return (
        <div>
            <header className="App-header">
                <LottieAnimation
                    animationData={animationData}
                    style={{ top: scrollPosition }}
                />
                <div className="header-text">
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
                        }} onClick={scrollToTop}>HOME</Link>
                    <h4 style={{ position: 'absolute', top: '40px', right: '368px', cursor: 'pointer' }} onClick={scrollToSection0}>SERVICES</h4>
                    <Link to="/notices"
                        style={{
                            position: 'absolute',
                            top: '63px',
                            right: '258px',
                            background: 'transparent',
                            border: 'none',
                            color: '#fff', // 텍스트 색상 설정 (예: 흰색)
                            fontSize: '18px', // 폰트 크기 조정
                            cursor: 'pointer', // 마우스 오버 시 커서 변경
                            fontWeight: 'bold',
                            textDecorationLine: 'none'
                        }}>NOTICE</Link>
                    <Link to="/qaas"
                        style={{
                            position: 'absolute',
                            top: '63px',
                            right: '177px',
                            background: 'transparent',
                            border: 'none',
                            color: '#fff', // 텍스트 색상 설정 (예: 흰색)
                            fontSize: '18px', // 폰트 크기 조정
                            cursor: 'pointer', // 마우스 오버 시 커서 변경
                            fontWeight: 'bold',
                            textDecorationLine: 'none'
                        }}>FAQs</Link>
                    <>
                        {isLoggedIn ? (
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
                        ) : (
                            <>
                                <button onClick={() => setShowLogin(true)}
                                    style={{
                                        position: 'fixed',
                                        top: '63px',
                                        right: '73px',
                                        background: 'transparent',
                                        border: 'none',
                                        color: '#fff',
                                        fontSize: '18px',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}>LOGIN</button>
                                {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
                            </>
                        )}
                    </>
                    <div>
                        {userInfo.nickname ? (
                            <Link to="/mypage"
                                style={{
                                    position: 'absolute', 
                                    top: '133px', 
                                    left: '220px',
                                    background: 'transparent',
                                    fontColor: 'white',
                                    border: 'none',
                                    cursor: 'pointer', 
                                    fontSize: '40px',
                                    textDecorationLine: 'none',
                                    color: 'inherit',
                                    fontWeight: 'bold'
                                }}>{`안녕하세요, ${userInfo.nickname}님`}</Link>
                        ) : (
                            <h4 style={{ position: 'absolute', top: '80px', left: '220px', fontSize: '40px' }}>SAFE GUARD</h4>
                        )}
                    </div>
                    <h4 style={{ position: 'absolute', top: '180px', left: '220px', fontSize: '20px', textAlign: 'left' }}>안전한 내일을 만들어가는,<br />
                        지금 여기에 당신의 평화를 지키는 첫 걸음을 시작합니다.<p>since 2024</p></h4>
                </div>
            </header>

            <div className="section0" ref={section0Ref}>
                <h4 style={{ position: 'absolute', top: '1005px', left: '30px', fontSize: '18px', transform: 'rotate(270deg)' }}>SERVICES</h4>

                <div className="sectionImage1" style={{ top: '1005px', left: '220px' }}>
                    <img src={servicesImage1} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="header-text">
                    <h4 style={{ position: 'absolute', top: '1480px', left: '220px', fontSize: '18px', textAlign: 'left' }}>AI 기반 위험 탐지
                        <p>첨단 AI 기술을 활용하여 흉기 탐지와 폭력적 행위 인식<br />을 실시합니다. 이를 통해 공공 장소에서의 위험 상황을<br /> 신속하게 감지하고 분석합니다.</p></h4>
                </div>
                <div className="sectionImage2" style={{ top: '1005px', right: '220px' }}>
                    <img src={servicesImage2} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="header-text">
                    <h4 style={{ position: 'absolute', top: '1480px', right: '200px', fontSize: '18px', textAlign: 'left' }}>빠른 경고 및 대응
                        <p>시스템은 위험 상황을 실시간으로 인식하고, 필요한 경<br />고 및 조치를 즉각적으로 실행합니다. 이로써 범죄 예방<br />과 대응 시간 단축에 기여합니다.</p></h4>
                </div>
            </div>

            <div className="section1">
                <div className="sectionImage3" style={{ top: '1900px', left: '220px' }}>
                    <img src={servicesImage3} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="header-text">
                    <h4 style={{ position: 'absolute', top: '2375px', left: '220px', fontSize: '18px', textAlign: 'left' }}>통합 안전 관리 시스템
                        <p>흉기 탐지와 폭력적 행위 인식을 통합하여 종합적인<br /> 안전 솔루션을 제공합니다. 이를 통해 공공 안전 감시<br />와 범죄 예방을 한 단계 더 발전시킵니다.</p></h4>
                </div>
                <div className="sectionImage4" style={{ top: '1900px', right: '220px' }}>
                    <img src={servicesImage4} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="header-text">
                    <h4 style={{ position: 'absolute', top: '2375px', right: '200px', fontSize: '18px', textAlign: 'left' }}>사용자 친화적
                        <p>사용자 중심으로 설계된 직관적이고 친절한 인터페이스<br />를 통해, 모든 사용자가 시스템을 쉽게 활용할 수 있으며,<br /> 더 안전한 환경을 조성합니다.</p></h4>
                </div>
            </div>
        </div>

    );
}

export default MainContent;

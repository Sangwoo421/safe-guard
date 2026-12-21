import LoginModal from '../LoginModal.js';
import React, { useState, useEffect } from 'react';
import '../App.css';
import AddNfaqModal from './AddNfaqModal.js';
import NfaqModal from './NfaqModal.js';
import './Nfaq.css';

// eslint-disable-next-line no-restricted-globals
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction, loginAction, setUserInfo } from '../redux/action.js';

function NfaqBoard() {
  const [qaas, setqaas] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedNfaq, setSelectedNfaq] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const dispatch = useDispatch();
  const isLoggedIn = useSelector(state => state.isLoggedIn);
  console.log('isLoggedIn:', isLoggedIn);

  const userInfo = useSelector(state => state.userInfo);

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
    console.log('Selected Nfaq:', selectedNfaq);
    // eslint-disable-next-line no-restricted-globals
  }, [dispatch, location.search, selectedNfaq]);

  const handleNfaqClick = (nfaq) => {
    console.log('Nfaq ID:', nfaq.id); // 공지사항의 ID 출력
    setSelectedNfaq(nfaq);
  };

  useEffect(() => {
    const fetchqaas = async () => {
      try {
        const response = await fetch('http://220.69.241.126:8080/api/faqs/');
        if (!response.ok) {
          throw new Error('공지사항을 불러오는데 실패했습니다.');
        }
        const data = await response.json();
        console.log('Fetched qaas:', data);
        setqaas(data); // 받아온 데이터로 공지사항 목록 상태 업데이트
      } catch (error) {
        console.error(error);
      }
    };

    fetchqaas();
  }, []);

  const deleteNfaq = async (id) => {
    if (typeof id === 'undefined') {
      console.error("Error: 공지사항 ID가 undefined입니다.");
      return; // 함수 종료
    }
    try {
      const response = await fetch(`http://220.69.241.126:8080/api/faqs/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('공지사항 삭제 실패');
      }
      // 성공적으로 삭제된 경우, 상태 업데이트
      const updatedqaas = qaas.filter(nfaq => nfaq.id !== id);
      setqaas(updatedqaas);
      setSelectedNfaq(null); // 선택된 공지사항 초기화
    } catch (error) {
      console.error("Error: 공지사항 삭제 실패", error);
    }
  };

  // 공지사항을 수정하는 함수
  const onUpdate = async (updatedNfaq) => {
    try {
      const response = await fetch(`http://220.69.241.126:8080/api/faqs/${updatedNfaq.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedNfaq),
      });
      if (!response.ok) {
        throw new Error('공지사항 수정 실패');
      }
      // 여기서는 응답 데이터를 직접 사용하지 않고, 요청에 사용된 데이터로 UI를 업데이트합니다.
      // 실제 응답 데이터를 사용하는 것이 더 좋은 방법일 수 있습니다.
      setqaas(qaas.map(nfaq =>
        nfaq.id === updatedNfaq.id ? { ...nfaq, ...updatedNfaq } : nfaq
      ));
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('ko-KR', options);
  };

  const handleKakaoLogout = () => {
    dispatch(logoutAction()); // 로그아웃 액션 디스패치
  };

  return (
    <div>
      <div className="nfaq-board">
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
            }}>HOME</Link>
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
        </div>

        <h2 style={{ textAlign: 'center' }}>FAQs</h2>

        {isLoggedIn && (
          <button onClick={() => setShowModal(true)} className="add-nfaq-button"
            style={{
              float: "right",
              marginTop: '0px',
              marginBottom: '0px',
            }}>추가</button>
        )}

        <p style={{
          fontSize: '18px',
          fontWeight: 'bold',
          borderBottom: '1px solid #000',
        }}>제목</p>
        {showModal && <AddNfaqModal onClose={() => setShowModal(false)} onAddNfaq={(newNfaq) => setqaas([...qaas, newNfaq])} />}
        {qaas.map((nfaq) => (
          <div key={nfaq.id} onClick={() => handleNfaqClick(nfaq)}>
            <h3 style={{ cursor: 'pointer' }}>{nfaq.title}</h3>
            <p style={{ fontSize: '13px' }}>{formatDate(nfaq.createdAt)}</p>
          </div>
        ))}
        {selectedNfaq && (
          <NfaqModal
            id={selectedNfaq.id}
            title={selectedNfaq.title}
            content={selectedNfaq.content}
            onClose={() => setSelectedNfaq(null)}
            onDelete={() => deleteNfaq(selectedNfaq.id)}
            onUpdate={onUpdate}
            createdAt={selectedNfaq.createdAt}
          />
        )}

      </div>
    </div>

  );
}

export default NfaqBoard;
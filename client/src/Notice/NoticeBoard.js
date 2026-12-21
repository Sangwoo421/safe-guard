//NoticeBoard.js
import LoginModal from '../LoginModal.js';
import React, { useState, useEffect } from 'react';
import '../App.css';
import AddNoticeModal from './AddNoticeModal.js';
import NoticeModal from './NoticeModal.js';
import './Notice.css';
// eslint-disable-next-line no-restricted-globals
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction, loginAction, setUserInfo } from '../redux/action.js';

function NoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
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
    console.log('Selected Notice:', selectedNotice);
    // eslint-disable-next-line no-restricted-globals
  }, [dispatch, location.search, selectedNotice]);

  const handleNoticeClick = (notice) => {
    console.log('Notice ID:', notice.id); // 공지사항의 ID 출력
    setSelectedNotice(notice);
  };

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch('http://220.69.241.126:8080/api/notices/');
        if (!response.ok) {
          throw new Error('공지사항을 불러오는데 실패했습니다.');
        }
        const data = await response.json();
        console.log('Fetched Notices:', data);
        setNotices(data); // 받아온 데이터로 공지사항 목록 상태 업데이트
      } catch (error) {
        console.error(error);
      }
    };

    fetchNotices();
  }, []);

  const deleteNotice = async (id) => {
    if (typeof id === 'undefined') {
      console.error("Error: 공지사항 ID가 undefined입니다.");
      return; // 함수 종료
    }
    try {
      const response = await fetch(`http://220.69.241.126:8080/api/notices/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('공지사항 삭제 실패');
      }
      // 성공적으로 삭제된 경우, 상태 업데이트
      const updatedNotices = notices.filter(notice => notice.id !== id);
      setNotices(updatedNotices);
      setSelectedNotice(null); // 선택된 공지사항 초기화
    } catch (error) {
      console.error("Error: 공지사항 삭제 실패", error);
    }
  };

  // 공지사항을 수정하는 함수
  const onUpdate = async (updatedNotice) => {
    try {
      const response = await fetch(`http://220.69.241.126:8080/api/notices/${updatedNotice.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedNotice),
      });
  
      if (!response.ok) {
        throw new Error('공지사항 수정 실패');
      }
  
      // 수정된 공지사항 데이터를 서버로부터 응답받음
      const updatedNoticeData = await response.json();
  
      // 응답받은 데이터로 상태 업데이트
      setNotices(notices.map(notice =>
        notice.id === updatedNoticeData.id ? updatedNoticeData : notice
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
      <div className="notice-board">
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

        <h2 style={{ textAlign: 'center' }}>공지사항</h2>

        {isLoggedIn && ( // isLoggedIn이 true일 때만 버튼 렌더링
          <button onClick={() => setShowModal(true)} className="add-notice-button"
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
        {showModal && <AddNoticeModal onClose={() => setShowModal(false)} onAddNotice={(newNotice) => setNotices([...notices, newNotice])} />}
        {notices.map((notice) => (
          <div key={notice.id} onClick={() => handleNoticeClick(notice)}>
            <h3 style={{ cursor: 'pointer' }}>{notice.title}</h3>
            <p style={{ fontSize: '13px' }}>{formatDate(notice.createdAt)}</p>
          </div>
        ))}
        {selectedNotice && (
          <NoticeModal
            id={selectedNotice.id}
            title={selectedNotice.title}
            content={selectedNotice.content}
            onClose={() => setSelectedNotice(null)}
            onDelete={() => deleteNotice(selectedNotice.id)}
            onUpdate={onUpdate}
            createdAt={selectedNotice.createdAt} // 변경: created_at -> createdAt
          />
        )}
      </div>
    </div>

  );
}

export default NoticeBoard;
import React, { useState } from 'react';
import '../App.css'; // 모달에 대한 스타일을 별도의 CSS 파일에 정의
import './Notice.css';
import { useSelector } from 'react-redux';

function NoticeModal({ id, title, content, onClose, onDelete, onUpdate, createdAt }) {
  // 수정 모드 상태
  const [isEditMode, setIsEditMode] = useState(false);
  // 수정을 위한 로컬 상태
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedContent, setEditedContent] = useState(content);

  // 수정 완료 핸들러
  const handleUpdateClick = () => {
    // 실제 애플리케이션에서는 여기서 업데이트 로직을 구현
    onUpdate({ id, title: editedTitle, content: editedContent });
    onClose(); // 모달 닫기
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('ko-KR', options);
  };

  const isLoggedIn = useSelector(state => state.isLoggedIn);
  console.log('isLoggedIn:', isLoggedIn);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-button">
          {isEditMode ? (
            <>
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                style={{
                  minHeight: 'auto',
                  minWidth: '800px',
                  borderRadius: '10px',
                }}
              />
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                style={{
                  minHeight: '750px',
                  minWidth: '800px',
                  borderRadius: '10px',
                }}
              />
              {isLoggedIn && (
                <button onClick={handleUpdateClick}
                  style={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    float: 'right',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>수정</button>
              )}
              <button onClick={() => setIsEditMode(false)}
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  float: 'right',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>취소</button>
            </>
          ) : (
            <>
              <h2>{title}</h2>
              <p style={{
                fontSize: '13px',
                minHeight: 'auto',
                minWidth: '800px',
                whiteSpace: 'pre-wrap',
              }}>{formatDate(createdAt)}</p>
              <p>{content}</p>
              <div className='Button'>
              {isLoggedIn && (
                <button onClick={() => setIsEditMode(true)}
                  style={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    float: 'right',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>수정</button>)}
                 {isLoggedIn && (
                <button onClick={onDelete}
                  style={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    float: 'right',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>삭제</button>)}
                <button onClick={onClose}
                  style={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    float: 'right',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>닫기</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default NoticeModal;

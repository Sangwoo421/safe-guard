import React from 'react';
import '../App.css';
import './Notice.css';

function AddNoticeModal({ onAddNotice, onClose }) {
  const handleSubmit = async (event) => {
    console.log('handleSubmit 실행됨');
    event.preventDefault();
    const title = event.target.title.value;
    const content = event.target.content.value;

    const apiEndpoint = 'http://localhost:8080/api/notices/';

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, content })
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log('서버로부터의 응답:', responseData);

        const newNotice = responseData; // 예를 들어, 서버 응답이 새 공지사항 객체를 그대로 반환한다고 가정
        onAddNotice(newNotice); // 수정
        onClose(); // 성공적으로 데이터를 추가한 후 모달 닫기
      } else {
        // 서버 에러 처리
        console.error('서버 에러:', response.statusText);
      }
    } catch (error) {
      // 네트워크 에러 처리
      console.error('네트워크 에러:', error);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="title" type="text" placeholder="제목" required
              style={{
                minHeight: 'auto',
                minWidth: '800px',
                borderRadius: '10px',
                borderRadius: '10px',
                border: '1px solid #ccc',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }} />
          </div>
          <div className="form-group">
            <textarea name="content" placeholder="내용" required
              style={{
                minHeight: '350px',
                minWidth: '800px',
                borderRadius: '10px',
                border: '1px solid #ccc',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }} />
          </div>
          <button type="submit"
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              float: 'right',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>저장</button>
          <button type="button" onClick={onClose}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              float: 'right',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>취소</button>
        </form>
      </div>
    </div>

  );
}

export default AddNoticeModal;

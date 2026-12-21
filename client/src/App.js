import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import NoticeBoard from './Notice/NoticeBoard';
import MainContent from './MainContent'; // 메인 컨텐츠 컴포넌트
import NfaqBoard from './Faq/NfaqBoard'; // FAQ 컴포넌트 import
import { Provider } from 'react-redux';
import store from './redux/store.js';
import Mypage from './Mypage/Mypage.js';

function App() {
  return (
    <Provider store={store}> {/* Redux 스토어 제공 */}
      <div className="App">
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/notices" element={<NoticeBoard />} />
          <Route path="/qaas" element={<NfaqBoard />} />
          <Route path="/mypage" element={<Mypage />} />
        </Routes>
      </div>
    </Provider>
  );
}

export default App;

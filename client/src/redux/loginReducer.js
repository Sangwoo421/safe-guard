// action.js 파일에서 액션 타입을 import
import { LOGIN, LOGOUT, SET_USER_INFO } from './action'; // './action' 경로가 맞는지 확인해야 함

const initialState = {
  isLoggedIn: false,
  userInfo: {},
};

function loginReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN:
      return { ...state, isLoggedIn: true };
    case LOGOUT:
      return { ...state, isLoggedIn: false, userInfo: {} };
    case SET_USER_INFO:
      return { ...state, userInfo: action.payload }; // 사용자 정보 업데이트
    default:
      return state;
  }
}

export default loginReducer;


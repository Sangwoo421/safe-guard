// action.js

// 로그인하고 로그아웃할 때 쓸 액션 타입들 정의
export const LOGIN = 'LOGIN';
export const LOGOUT = 'LOGOUT';

// 액션 생성자 함수들
export const loginAction = () => ({
  type: LOGIN,
});

// 서버 세션을 끊는다. 화면 상태는 logoutAction으로 따로 비운다
export const requestLogout = () =>
  fetch('/auth/logout').catch((error) => console.error('로그아웃 요청 실패:', error));

export const logoutAction = () => ({
  type: LOGOUT,
});

export const SET_USER_INFO = 'SET_USER_INFO';

// 사용자 정보를 업데이트하는 액션 생성자
export const setUserInfo = (userInfo) => ({
  type: SET_USER_INFO,
  payload: userInfo,
});

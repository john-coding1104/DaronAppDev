import { call, delay, put, takeLatest } from 'redux-saga/effects';
import {
  LOGIN_REQUEST,
  loginSuccess,
  loginFailure,
  LOGOUT_REQUEST,
} from '../actions';

// Fake API call – replace with real Symfony API later
function* fakeLoginApi({ email }) {
  // Simulate network delay
  yield delay(800);
  // In a real call, you'd `return yield call(api.login, email, password);`
  return { email };
}

function* handleLogin(action) {
  try {
    const { email } = action.payload;
    const user = yield call(fakeLoginApi, { email });
    yield put(loginSuccess(user));
  } catch (err) {
    yield put(loginFailure(err.message || 'Login failed'));
  }
}

function* handleLogout() {
  // Placeholder for logout side effects (e.g., clearing tokens)
}

export function* watchAuth() {
  yield takeLatest(LOGIN_REQUEST, handleLogin);
  yield takeLatest(LOGOUT_REQUEST, handleLogout);
}


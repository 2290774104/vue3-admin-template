import { $get } from '@/http';

export function httpGetLogin() {
  return $get('/user/login');
}

export function httpGetInfo() {
  return $get('/user/info');
}

export function httpGetLogout() {
  return $get('/user/logout');
}

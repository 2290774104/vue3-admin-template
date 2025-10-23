import Request from './request';
const AJ = 'application/json';
const AXC = 'application/x-www-form-urlencoded;charset=UTF-8';

export const request = new Request({
  timeout: 1000 * 60 * 1,
  interceptors: {
    // 请求拦截器
    requestInterceptors: (config) => {
      // console.log('实例请求拦截器');
      return config;
    },
    // 响应拦截器
    responseInterceptors: (result) => {
      // console.log('实例响应拦截器');
      return result;
    },
  },
});

export function $post<T>(
  url: string,
  data: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AJ;
  return request.request<T>({
    method: 'post',
    url,
    data,
    headers: { 'Content-Type': ct },
  });
}

export function $get<T>(
  url: string,
  data?: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AXC;
  data = data || {};
  return request.request<T>({
    method: 'get',
    url,
    params: data,
    headers: {
      'Content-Type': ct,
    },
  });
}

export function $delete<T>(
  url: string,
  data?: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AXC;
  data = data || {};
  return request.request<T>({
    method: 'delete',
    url,
    params: data,
    headers: {
      'Content-Type': ct,
    },
  });
}

export function $put<T>(
  url: string,
  data: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AJ;
  data = data || {};
  return request.request<T>({
    method: 'put',
    url,
    data,
    headers: { 'Content-Type': ct },
  });
}

export function $getBlob<T>(
  url: string,
  data?: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AXC;
  data = data || {};
  return request.request<T>({
    method: 'get',
    url,
    params: data,
    responseType: 'blob',
    headers: {
      'Content-Type': ct,
    },
  });
}

export function $postBlob<T>(
  url: string,
  data: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AJ;
  return request.request<T>({
    method: 'post',
    url,
    data,
    responseType: 'blob',
    headers: { 'Content-Type': ct },
  });
}

export function $postArraybuffer<T>(
  url: string,
  data: Record<string, any>,
  contentType?: string
) {
  const ct = contentType || AJ;
  return request.request<T>({
    method: 'post',
    url,
    data,
    responseType: 'arraybuffer',
    headers: { 'Content-Type': ct },
  });
}

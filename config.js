// // config.js — CommonJS, works with Node and React Native
// const isDev =
//   typeof __DEV__ !== 'undefined'
//     ? __DEV__
//     : (process.env.NODE_ENV || 'development') !== 'production';

// const DEV_URL = process.env.DEV_API || 'http://192.168.29.121:5000';
// const PROD_URL = process.env.PROD_API || 'https://api.seyonacademy.com/';

// const BASE_URL = isDev ? DEV_URL : PROD_URL;

// const api = BASE_URL.endsWith('/') ? `${BASE_URL}api` : `${BASE_URL}`;

// module.exports = { api };
// const isDev =
//   typeof __DEV__ !== 'undefined'
//     ? __DEV__
//     : (process.env.NODE_ENV || 'development') !== 'production';

// const DEV_URL = process.env.DEV_API || 'http://192.168.29.121:5000';
// const PROD_URL = process.env.PROD_API || 'https://api.seyonacademy.com/';

// const BASE_URL = isDev ? DEV_URL : PROD_URL;

// export const api = PROD_URL.endsWith('/') ? `${PROD_URL}api` : `${PROD_URL}`;
// console.log('api', api);

// export default { api };

const isDev =
  typeof __DEV__ !== 'undefined'
    ? __DEV__
    : process.env.NODE_ENV !== 'production';
// const isDev = false;
const DEV_URL = 'http://192.168.29.121:5000';
const PROD_URL = 'https://seyonacademy-api.onrender.com';

const BASE_URL = isDev ? DEV_URL : PROD_URL;

export const api = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;

console.log('IS_DEV:', isDev);
console.log('API BASE URL:', api);

export default { api };

// import axios from 'axios';

// // Replace BASE_URL with your backend address. For device testing, use your machine's LAN IP.
// export const BASE_URL = 'http://192.168.0.100:4000'; // <- change this

// export const api = axios.create({
// baseURL: BASE_URL + '/api',
// timeout: 5000
// });
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://192.168.1.40:5000/api", // use your PC's IP address + port
//   timeout: 5000,
// });

// const API = "http://192.168.29.121:5000/api";
// export default API;
// api/api.js
const axios = require('axios');
const { api } = require('../config'); // correct relative path, CommonJS

const API = axios.create({ baseURL: api, timeout: 15000 });
console.log('API BASE =', API.defaults.baseURL);

module.exports = API;

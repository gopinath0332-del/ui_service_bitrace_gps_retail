import axios from "axios";
import util from "../util/appUtil";

const defaultOptios = {
  headers: {
    'Content-Type': 'application/json',
    "authorization": util.getAuthKey()
  }
};
let instance = axios.create(defaultOptios);
instance.interceptors.request.use(function (config) {
  // Do something before request is sent
  return config;
}, function (error) {
  return Promise.reject(error);
});

export const getService = () => {
  if (!instance) {
    instance = axios.create(defaultOptios);
  }

  return instance;
};

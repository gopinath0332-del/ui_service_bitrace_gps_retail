import axios from "axios";
import util from "../util/appUtil";

const defaultOptions = {
  headers: {
    'Content-Type': 'application/json',
    "authorization": util.getAuthKey()
  }
};
let instance = axios.create(defaultOptions);
// response interceptors
instance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  const { status } = error.response;
  // log out application if status is 401/403
  if (status == 401 || status == 403) {
    util.clearUsername();
    window.location.reload();
  }
  return Promise.reject(error);
});

export const getService = () => {
  if (!instance) {
    instance = axios.create(defaultOptions);
  }

  return instance;
};

/**
 * service file which contains all rest-api details
 */

import axios from "axios";
import AppUtil from "../util/appUtil";


/**
 * Method to login
 * @param username
 * @param password
 * @returns {AxiosPromise<any>}
 */
export const login = ({ username, password }) => {
  return axios.post(`${AppUtil.getAppUrl()}/auth/login`, { user_name: username, password });
  // return axios.post(`http://35.190.137.70:8080/vms_auth/v1/auth/login`, { user_name: username, password });
};

/**
 * Method to generate otp
 * @param username
 * @returns {AxiosPromise<any>}
 */
export const sendOtp = username => {
  return axios.get(`${AppUtil.getAppUrl()}/generateotp?userName=${username}`);
};

/**
 *
 * @param username
 * @param password
 * @param otp
 * @returns {AxiosPromise<any>}
 */
export const changePassword = ({ username, password, otp }) => {
  return axios.post(`${AppUtil.getAppUrl()}/changepassword`, { username, password, otp });
};

/**
 * service file which contains all rest-api details
 */

import axios from "axios";


/**
 * Method to login
 * @param username
 * @param password
 * @returns {AxiosPromise<any>}
 */
export const login = ({username, password}) => {
  return axios.post("./login", {username, password});
};

/**
 * Method to generate otp
 * @param username
 * @returns {AxiosPromise<any>}
 */
export const sendOtp = username => {
  return axios.get(`./generateotp?userName=${username}`);
};

/**
 *
 * @param username
 * @param password
 * @param otp
 * @returns {AxiosPromise<any>}
 */
export const changePassword = ({username, password, otp}) => {
  return axios.post("./changepassword", {username, password,otp});
};

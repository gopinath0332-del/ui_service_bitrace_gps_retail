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
  // return axios.post(`${AppUtil.getAppUrl()}/auth/login`, { user_name: username, password });
  return axios.post(`http://35.190.137.70:8080/vms_auth/v1/auth/login`, { user_name: username, password });
  /* var xhttp = new XMLHttpRequest();
  var params = JSON.stringify({ user_name: username, password });
  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
      console.log("text;::",this.responseText);
      console.log("header:::",xhttp.getAllResponseHeaders());
    }
  };
  xhttp.open("POST", "http://35.190.137.70:8080/vms_auth/v1/auth/login", true);
  xhttp.setRequestHeader("Access-Control-Request-Headers", "authorization");
  xhttp.setRequestHeader("authorization", "*");
  xhttp.setRequestHeader("Content-type", "application/json");
  xhttp.send(params);*/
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

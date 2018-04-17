import { getService } from "./clientService"

import AppUtil from "../util/appUtil";
const axios = getService();

/**
 * api to logout application
 * @returns {AxiosPromise<any>}
 */
export const logout = () => axios.get(`${AppUtil.getAppUrl()}/logout`);

/**
 * api to get notification  settings
 */
export const getNotification = () => axios.get(`${AppUtil.getAppUrl()}/settings/communication`);


/**
 * api to update notification settings
 */
export const updateNotification = (payload) => axios.post(`${AppUtil.getAppUrl()}/settings/communication`, payload);


/**
 * Method to get vehicles list
 */
export const getVehicles = () => axios.get(`${AppUtil.getAppUrl()}/vehicles`);

/**
 * Method to update profile settings
 * @param {Object} payload
 */
export const updateProfile = (payload) => axios.post(`${AppUtil.getAppUrl()}/settings/profile`, payload);

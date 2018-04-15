import {getService} from "./clientService"

import AppUtil from "../util/appUtil";
const axios = getService();

/**
 * api to logout application
 * @returns {AxiosPromise<any>}
 */
export const logout = () => axios.get(`${AppUtil.getAppUrl()}/logout`);

/**
 * api to get notification 
 */
export const getNotification = () => axios.get(`${AppUtil.getAppUrl()}/settings/communication`);


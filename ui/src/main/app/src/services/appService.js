import {getService} from "./clientService"

import AppUtil from "../util/appUtil";
const axios = getService();

/**
 * api to logout application
 * @returns {AxiosPromise<any>}
 */
export const logout = () => axios.get(`${AppUtil.getAppUrl()}/logout`);


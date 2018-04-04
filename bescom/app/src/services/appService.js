import axios from "axios";
import AppUtil from "../util/appUtil";

/**
 * api to logout application
 * @returns {AxiosPromise<any>}
 */
export const logout = () => axios.get(`${AppUtil.getAppUrl()}/logout`);


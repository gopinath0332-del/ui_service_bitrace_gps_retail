import { getService } from "./clientService"

import AppUtil from "../util/appUtil";
const axios = getService();


/**
 * Method to get vehicles list
 */
export const getVehicles = () => axios.get(`${AppUtil.getAppUrl()}/vehicles/start/2018-04-04 08:35:27/end/2018-04-13 11:46:27`);


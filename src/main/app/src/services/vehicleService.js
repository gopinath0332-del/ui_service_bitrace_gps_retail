import { getService } from "./clientService";
import moment from "moment";

import AppUtil from "../util/appUtil";
const axios = getService();


/**
 * Method to get vehicles list
 */
export const getVehicles = () => axios.get(`${AppUtil.getAppUrl()}/vehicles/start/${moment().startOf("day").format("YYYY-MM-DD HH:mm:ss")}/end/${moment().endOf("day").format("YYYY-MM-DD HH:mm:ss")}`);


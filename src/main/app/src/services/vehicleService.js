import { getService } from "./clientService";
import moment from "moment";

import AppUtil from "../util/appUtil";
const axios = getService();


/**
 * Method to get vehicles list
 */
export const getVehicles = (date = moment()) => axios.get(`${AppUtil.getAppUrl()}/vehicles/start/${date.startOf("day").format("YYYY-MM-DD HH:mm:ss")}/end/${date.endOf("day").format("YYYY-MM-DD HH:mm:ss")}`);


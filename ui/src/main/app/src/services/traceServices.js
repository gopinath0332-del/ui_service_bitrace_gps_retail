import {getService} from "./clientService"
import AppUtil from "../util/appUtil";

const axios = getService();

export const getTraceHistory = (vehicleId, fromDate, toDate) => {
   const url = `${AppUtil.getAppUrl()}/trace/vehicle/id/${vehicleId}/start/${fromDate}/end/${toDate}`;
   return axios.get(url);
};

/**
 * Api to get trace vehicles list
 */
export const getTraceVehicles = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);
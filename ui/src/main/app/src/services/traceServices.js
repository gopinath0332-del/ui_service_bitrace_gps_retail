import {getService} from "./clientService"
import AppUtil from "../util/appUtil";

const axios = getService();

export const getTraceHistory = (vehicleId, fromDate, toDate) => axios.get(`${AppUtil.getAppUrl()}/trace/vehicle/id/${vehicleId}`);

/**
 * Api to get trace vehicles list
 */
export const getTraceVehicles = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);
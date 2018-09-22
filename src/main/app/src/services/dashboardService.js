import AppUtil from "../util/appUtil";
import {getService} from "./clientService";
import moment from "moment";

const axios = getService();
/**
 * api to get track details
 * @returns {AxiosPromise<any>}
 */
export const getTrackDetails = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);


/**
 * Api to get track Lat and Lang
 * @returns {AxiosPromise<any>}
 */
export const getTrackLatLng = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);

/**
 * Api to get device data.
 * @returns {AxiosPromise<any>}
 */
export const getDeviceData =  () => axios.get(`${AppUtil.getAppUrl()}/trace/vehiclesdata`);

/**
 * Api to stop vehicle
 * @param {String} vehicleNumber
 */
export const stopVehicle = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/stopvehicle/number/${vehicleNumber}`);

/**
 * Api to stop vehicle
 * @param {String} vehicleNumber
 */
export const startVehicle = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/startvehicle/number/${vehicleNumber}`);
/**
 * Api to get vehicle run time
 * @param {String} vehicleNumber
 */
export const getVehicleRunTime = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/vehicleruntime/number/${vehicleNumber}/start/${moment().startOf("day").format("YYYY-MM-DD HH:mm:ss")}/end/${moment().endOf("day").format("YYYY-MM-DD HH:mm:ss")}`);

// export const getVehicleRunTime = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/vehicleruntime/number/${vehicleNumber}/start/2018-04-05 08:35:27/end/2018-04-13 11:46:27`);

/**
 * Api to get vehicle run distance
 * @param {String} vehicleNumber
 */
export const getVehicleRunDistance = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/vehicletotalrun/number/${vehicleNumber}/start/${moment().startOf("day").format("YYYY-MM-DD HH:mm:ss")}/end/${moment().endOf("day").format("YYYY-MM-DD HH:mm:ss")}`);

// export const getVehicleRunDistance = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/vehicletotalrun/number/${vehicleNumber}/start/2018-04-05 08:35:27/end/2018-04-13 11:46:27`);

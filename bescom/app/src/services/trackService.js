import axios from "axios";
import AppUtil from "../util/appUtil";

/**
 * Api to get all vehicles list
 */
export const getVehicles = () => axios.get(`${AppUtil.getAppUrl()}/getVehiclelist`);

/**
 * Api to get vehicle detail by vehicle id
 * @param {string} id 
 */
export const getVechicleById = id => axios.get(`${AppUtil.getAppUrl()}/getTrackList1DetailsVeh?vehicleId=${id}`);


/**
 * Api to get device detail by device id.
 * @param {string} id 
 */
export const getVehicleLatLngById = id => axios.get(`${AppUtil.getAppUrl()}/getTrackList1LatLongVeh?deviceId=${id}`);

/**
 * Method to get live lat-lng of vehicles by device id
 * 
 * @param {string} deviceId 
 * @param {string} timeStamp 
 */
export const getVehicleLiveLatLng = (deviceId, timeStamp) => axios.get(`${AppUtil.getAppUrl()}/getTrackListLiveTracking`, {
   params: {
      deviceId,
      timeStamp
   }
});
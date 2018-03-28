import axios from "axios";

/**
 * Api to get all vehicles list
 */
export const getVehicles = () => axios.get("./getVehiclelist");

/**
 * Api to get vehicle detail by vehicle id
 * @param {string} id 
 */
export const getVechicleById = id => axios.get(`./getTrackList1DetailsVeh?vehicleId=${id}`);


/**
 * Api to get device detail by device id.
 * @param {string} id 
 */
export const getVehicleLatLngById = id => axios.get(`./getTrackList1LatLongVeh?deviceId=${id}`);

/**
 * Method to get live lat-lng of vehicles by device id
 * 
 * @param {string} deviceId 
 * @param {string} timeStamp 
 */
export const getVehicleLiveLatLng = (deviceId, timeStamp) => axios.get("./getTrackListLiveTracking", {
   params: {
      deviceId,
      timeStamp
   }
});
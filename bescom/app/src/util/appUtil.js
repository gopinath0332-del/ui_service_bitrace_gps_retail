import * as constants from "./constants";

/**
 * App Utitlity class
 * 
 * @export
 * @class AppUtilites
 */
export default class AppUtilites {
  /**
   * Method to set username to localstorage
   * 
   * @static
   * @param {string} [name=""] 
   * @param {string} [type="none"] 
   * @memberof AppUtilites
   */
  static setUsername(name = "", type = "none") {
    localStorage.setItem("username", name);
    localStorage.setItem("usertype", type);
  }

  /**
   * Method to get username from local storage
   * 
   * @static
   * @returns 
   * @memberof AppUtilites
   */
  static getUsername() {
    return localStorage.getItem("username");
  }

  /**
   * Method to get user type from local storage
   * 
   * @static
   * @memberof AppUtilites
   */
  static getUsertype() {
    localStorage.getItem("usertype");
  }

  /**
   * Method to get app url for rest service
   */
  static getAppUrl(){
    return ".";
    // return "http://bescom.bitracetech.com:7887/bescom";
  }

  /**
   * Method to get device details with give device data and lat lang 
   * 
   * @static
   * @param {Array of objects} [deviceLatLng=[]] 
   * @param {Object} [deviceDetails={}] 
   * @returns 
   * @memberof AppUtilites
   */
  static getDeviceDetails(deviceLatLng = [], deviceDetails = {}) {
    let data = [];
    try {
      data = deviceLatLng.map(device => {
        let [deviceId, lat, lng, vehicleRunning, timeString, accStatus] = device;
        const date = new Date(timeString).toLocaleDateString();
        const time = new Date(timeString).toLocaleTimeString();
        const currentDevice = deviceDetails[deviceId];
        if (currentDevice) {
          let [id, vehicleId, vehicleNumber, employeeName, UUId, subGroupName, groupName] = currentDevice;
          accStatus = accStatus.trim();
          if (accStatus === "00") {
            accStatus = constants.vehicleOff;
          } else if (accStatus === "01") {
            accStatus = constants.vehicleOn;
          }
          let engineStatus = constants.vehicleOff;
          if (accStatus === constants.vehicleOff) {
            engineStatus = constants.vehicleOff;
          } else if (accStatus === constants.vehicleOn && parseInt(vehicleRunning) === 0) {
            engineStatus = constants.vehicleIdle;
            accStatus = "idle";
          } else if (accStatus === constants.vehicleOn && parseInt(vehicleRunning) > 0) {
            accStatus = "Running";
            engineStatus = constants.vehicleRun;
          }
          let carIcon = "";
          if (accStatus === constants.vehicleOff) {
            carIcon = "carStop.png";
          } else if (accStatus === "idle" && parseInt(vehicleRunning) === 0) {
            carIcon = "carIdle.png";
          } else if (accStatus === "Running" && parseInt(vehicleRunning) > 0) {
            carIcon = "carStart.png";
          }
          return {
            groupName,
            subGroupName,
            speed: vehicleRunning,
            lat,
            lng,
            lastTrackTime: `${date} ${time}`,
            vehicleNumber,
            engineStatus,
            deviceId,
            vehicleId,
            icon: carIcon,
            employeeName,
            timeString
          };
        }
      }).filter(Boolean);
    } catch (e) {
      console.error("Error in parsing marker details: ", e);
    }
    return data;
  }
}

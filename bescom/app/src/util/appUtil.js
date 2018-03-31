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
  static getAppUrl() {
    return ".";
    // return "http://bescom.bitracetech.com:7887/bescom";
  }

  /**
   * Method to get trace car svg meta-data
   */
  static getTraceVehicleIcon() {
    let car = "M17.402,0H5.643C2.526,0,0,3.467,0,6.584v34.804c0,3.116,2.526,5.644,5.643,5.644h11.759c3.116,0,5.644-2.527,5.644-5.644 V6.584C23.044,3.467,20.518,0,17.402,0z M22.057,14.188v11.665l-2.729,0.351v-4.806L22.057,14.188z M20.625,10.773 c-1.016,3.9-2.219,8.51-2.219,8.51H4.638l-2.222-8.51C2.417,10.773,11.3,7.755,20.625,10.773z M3.748,21.713v4.492l-2.73-0.349 V14.502L3.748,21.713z M1.018,37.938V27.579l2.73,0.343v8.196L1.018,37.938z M2.575,40.882l2.218-3.336h13.771l2.219,3.336H2.575z M19.328,35.805v-7.872l2.729-0.355v10.048L19.328,35.805z";
    return {
      path: car,
      scale: .7,
      strokeColor: 'white',
      strokeWeight: .10,
      fillOpacity: 1,
      fillColor: '#404040',
      offset: '5%',
      // rotation: parseInt(heading[i]),
      anchor: new google.maps.Point(10, 25) // orig 10,50 back of car, 10,0 front of car, 10,25 center of car
    };
  }

  /**
   * Method to get geo location by lat and lng
   * 
   * @param {any} {lat,lng} 
   * @memberof AppUtilites
   */
  static getGeoLocation({ lat, lng }) {
    try {
      const geocoder = new google.maps.Geocoder;
      const latLng = {
        location: {
          lat: parseFloat(lat),
          lng: parseFloat(lng)
        }
      };
      geocoder.geocode(latLng, (results, status) => {
        console.log(results, status);
      })
    } catch (error) {
      console.error("Error in geting geo locations:::", error);
    }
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

import * as constants from "./constants";

/**
 * App utility class
 *
 * @export
 * @class AppUtilites
 */
export default class AppUtilities {

  static dropdownWidth = 180;

  /**
   * Method to set username to sessionStorage
   * @param {*} name
   * @param {*} id
   * @param {*} auth
   * @param {*} lat - default will be chennai
   * @param {*} lng
   */
  static setUsername(name = "", id, auth, lat = "13.0827", lng = "80.2707") {
    sessionStorage.setItem("username", name);
    sessionStorage.setItem("id", id);
    sessionStorage.setItem("isLogged", true);
    auth && sessionStorage.setItem("auth", btoa(auth));
    sessionStorage.setItem("lat", lat);
    sessionStorage.setItem("lng", lng);
  }

  /**
   * Method to clear sessionStorage details
   *
   * @static
   * @memberof AppUtilites
   */
  static clearUsername() {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("id");
    sessionStorage.removeItem("isLogged");
    sessionStorage.removeItem("auth");
    sessionStorage.removeItem("lat");
    sessionStorage.removeItem("lng");
  }

  /**
   * Method to get default lat
   */
  static getDefaultLat() {
    return parseFloat(sessionStorage.lat);
  }

  /**
   * Method to get default lng
   */
  static getDefaultLng() {
    return parseFloat(sessionStorage.lng);
  }

  /**
   * Method to get auth key
   *
   * @static
   * @returns
   * @memberof AppUtilites
   */
  static getAuthKey() {
    return atob(sessionStorage.getItem("auth"));
  }

  /**
   * Method to get user id.
   *
   * @static
   * @returns
   * @memberof AppUtilites
   */
  static getUserId() {
    return parseInt(sessionStorage.getItem("id"));
  }

  /**
   * Method to check login status of app.
   *
   * @static
   * @returns
   * @memberof AppUtilites
   */
  static isLogged() {
    return sessionStorage.isLogged ? JSON.parse(sessionStorage.isLogged) : false;
  }

  /**
   * Method to get username from local storage
   *
   * @static
   * @returns
   * @memberof AppUtilites
   */
  static getUsername() {
    return sessionStorage.getItem("username");
  }

  /**
   * Method to get user type from local storage
   *
   * @static
   * @memberof AppUtilites
   */
  static getUsertype() {
    sessionStorage.getItem("usertype");
  }

  /**
   * Method to get app url for rest service
   */
  static getAppUrl() {
    return "http://vms.bitracetech.com/VMSAPI/v1";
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
  static getGeoLocation({
    lat,
    lng
  }) {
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
   * Method to get marker details
   *
   * @static
   * @param {Array} devices
   * @memberof AppUtilites
   */
  static getMarkerDetails(devices) {
    let data = [];
    try {
      data = devices.map(item => {
        const date = new Date(item.recorded_at).toLocaleDateString();
        const time = new Date(item.recorded_at).toLocaleTimeString();
        let accStatus = item.status;
        if (accStatus == "00") {
          accStatus = constants.vehicleOff;
        } else if (accStatus == "01") {
          accStatus = constants.vehicleOn;
        }
        let engineStatus = constants.vehicleOff;
        if (accStatus === constants.vehicleOff) {
          engineStatus = constants.vehicleOff;
        } else if (accStatus === constants.vehicleOn && parseInt(item.speed) === 0) {
          engineStatus = constants.vehicleIdle;
          accStatus = "idle";
        } else if (accStatus === constants.vehicleOn && parseInt(item.speed) > 0) {
          accStatus = "Running";
          engineStatus = constants.vehicleRun;
        }
        let carIcon = "";
        if (accStatus === constants.vehicleOff) {
          carIcon = this.getVehicleTypeIcon(constants.vehicleOff, item.vehicle_type);
        } else if (accStatus === "idle" && parseInt(item.speed) === 0) {
          carIcon = this.getVehicleTypeIcon(constants.vehicleIdle, item.vehicle_type);
        } else if (accStatus === "Running" && parseInt(item.speed) > 0) {
          carIcon = this.getVehicleTypeIcon(constants.vehicleRun, item.vehicle_type);
        }
        return {
          lat: item.latitude,
          lng: item.longitude,
          vehicleId: item.vehicle_id,
          deviceId: item.gps_device_id,
          speed: item.speed,
          icon: carIcon,
          employeeName: item.driver_name || "",
          engineStatus,
          vehicleNumber: item.vehicle_number || "123",
          type: item.vehicle_type,
          lastTrackTime: `${date} ${time}`,
          timeString: item.recorded_at
        };
      });
    } catch (error) {
      console.log("Error in getting marker details:::", devices);
    }
    return data;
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

  static getDeviceDetails(deviceLatLng = {}, deviceDetails = []) {
    let data = {
      lat: deviceLatLng.latitude,
      lng: deviceLatLng.longitude,
      vehicleId: deviceLatLng.vehicle_id,
      deviceId: deviceLatLng.gps_device_id,
      speed: `${deviceLatLng.speed}`
    };
    try {
      let accStatus = deviceLatLng.status;
      const currentVehicle = deviceDetails.find(item => item.vehicle_id == deviceLatLng.vehicle_id);
      if (currentVehicle) {
        const date = new Date(deviceLatLng.recorded_at).toLocaleDateString();
        const time = new Date(deviceLatLng.recorded_at).toLocaleTimeString();
        // accStatus = accStatus.trim();
        if (accStatus == "00") {
          accStatus = constants.vehicleOff;
        } else if (accStatus == "01") {
          accStatus = constants.vehicleOn;
        }
        let engineStatus = constants.vehicleOff;
        if (accStatus === constants.vehicleOff) {
          engineStatus = constants.vehicleOff;
        } else if (accStatus === constants.vehicleOn && parseInt(deviceLatLng.speed) === 0) {
          engineStatus = constants.vehicleIdle;
          accStatus = "idle";
        } else if (accStatus === constants.vehicleOn && parseInt(deviceLatLng.speed) > 0) {
          accStatus = "Running";
          engineStatus = constants.vehicleRun;
        }
        let carIcon = "";
        if (accStatus === constants.vehicleOff) {
          carIcon = "carStop.png";
        } else if (accStatus === "idle" && parseInt(deviceLatLng.speed) === 0) {
          carIcon = "carIdle.png";
        } else if (accStatus === "Running" && parseInt(deviceLatLng.speed) > 0) {
          carIcon = "carStart.png";
        }
        data = {
          ...data,
          icon: carIcon,
          employeeName: currentVehicle.driver_name || "",
          engineStatus,
          vehicleNumber: currentVehicle.vehicle_number,
          type: currentVehicle.vehicle_type,
          lastTrackTime: `${date} ${time}`,
          timeString: deviceLatLng.recorded_at
        };
      }
    } catch (e) {
      console.error("Error in parsing marker details: ", e);
    }
    return data;
  }

  /**
   * Method to get vehicle icons base on status and type.
   *
   * @static
   * @param {*} status
   * @param {string} [type="truck"]
   * @returns String
   * @memberof AppUtilites
   */
  static getVehicleTypeIcon(status, type = "car") {
    let icon = null;
    switch (status) {
      case constants.vehicleOff:
        switch (type.toLocaleLowerCase()) {
          case "car":
            icon = "carStop.png"
            break;
          case "motorbike":
            icon = "bikeStop.png";
            break;
          default:
            icon = "truckStop.png";
            break;
        }
        break;
      case constants.vehicleIdle:
        switch (type.toLocaleLowerCase()) {
          case "car":
            icon = "carIdle.png"
            break;
          case "motorbike":
            icon = "bikeIdle.png";
            break;
          default:
            icon = "truckIdle.png";
            break;
        }
        break;
      case constants.vehicleRun:
        switch (type.toLocaleLowerCase()) {
          case "car":
            icon = "carStart.png"
            break;
          case "motorbike":
            icon = "bikeStart.png";
            break;
          default:
            icon = "truckStart.png";
            break;
        }
        break;
    }
    return icon;
  }

  /**
   * Method to open google maps cross link with marker
   *
   * @static
   * @param {String/Float} lat
   * @param {String/Float} lng
   * @returns String
   * @memberof AppUtilites
   */
  static getMapCrossLink(lat, lng) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  /**
   * Method to export file with data
   *
   * @static
   * @param {*} blobData
   * @param {*} fileName
   * @memberof AppUtilites
   */
  static exportFile(blobData, fileName = "export.pdf") {
    const a = document.createElement('a');
    const url = window.URL.createObjectURL(blobData);
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
  }

}

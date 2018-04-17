import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import queryString from "query-string";
import { SelectField, MenuItem } from 'material-ui';
import ReactSpeedometer from "react-d3-speedometer";

import style from "./track.less";
import * as actions from "../../actions/actions";
import * as dashboardService from "../../services/dashboardService";
import * as trackService from "../../services/trackService";
import AppUtil from "../../util/appUtil";
import Loader from "../view/Loader"
import * as constants from "../../util/constants";

import MapContainer from "../maps/MapContainer";

/**
 * class file for Track screen
 * 
 * @export
 * @class Track
 * @extends {Component}
 */
@connect((store) => {
  return {
    ...store.app
  }
})
@autobind
export default class Track extends Component {
  constructor(args) {
    super(args);
    this.continuePoll = true;
    this.hasPollStarted = false;
    this.pollInterval = 8000;
    const currentVehicle = queryString.parse(this.props.location.search);
    this.state = {
      currentVehicle: Object.keys(currentVehicle).length ? parseInt(currentVehicle.id, 10) : null,
      currentDevice: null,
      vehicles: [],
      deviceData: {}
    };
    this.currentMarker = null;
    this.endLocation = {};
    this.polyline = null;
    this.poly2 = null;
    this.step = 1;
    this.eol = null;
    this.timerHandle = null;
    this.lastVertex = 1;
  }
  componentWillMount() {
    this.initTrack();
  }

  componentDidMount() {
    dashboardService.getTrackDetails().then(({ data }) => {
      this.props.dispatch(actions.setDeviceDetails(data));
    }).catch(error => {
      console.error("error in getting device track details", error);
    });
    console.log("component did mount::", this.state.currentDevice);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.currentDevice === null && this.state.currentDevice) {
      this.getVehicleLatLng();
    }
  }
  componentWillUnmount() {
    // Terminate poll cycle once component removed.
    this.continuePoll = false;
    clearTimeout(this.timerHandle);
  }

  /**
   * Method to track vehicle lat & lng
   * 
   * @memberof Track
   */
  getVehicleLatLng(id = this.state.currentVehicle) {
    trackService.getVehicleLatLngById(id).then(({ data }) => {
      const deviceData = AppUtil.getDeviceDetails(data, this.state.vehicles);
      this.setState({ deviceData }, () => {
        !this.hasPollStarted && this.getLiveLatLng();
        this.hasPollStarted = true;
      });
    }).catch(error => {
      console.error("Error in getting live tracking:::", error);
    });
  }

  /**
   * Method to track Live Lat & Lng of vehicle
   * This method runs in conditional polling
   * 
   * @memberof Track
   */
  getLiveLatLng() {
    if (this.continuePoll) {
      trackService.getVehicleLiveLatLng(this.state.currentVehicle, this.state.deviceData.timeString).then(({ data }) => {
        const deviceData = AppUtil.getDeviceDetails(data, this.state.vehicles);
        this.setState({ deviceData }, () => {
          this.updateMarker();
        });
      }).catch(error => {
        console.error("Error in live locations:::", error);
      });
      setTimeout(() => this.getLiveLatLng(), this.pollInterval);
    }
  }

  initTrack() {
    try {
      trackService.getVehicles().then(({ data }) => {
        this.setState({ vehicles: data });
      }).catch(error => {
        console.error("Error in getting vehicles::", error);
      });
      this.state.currentVehicle && this.getVehicleLatLng();
    } catch (error) {
      console.error("Error in initializing track:::", error);
    }
  }

  handleVehicleChange(event, index, value) {
    this.setState({
      currentVehicle: value
    });
    const currentVehicle = this.state.vehicles.find(item => item.vehicle_id == value);
    if (this.currentMarker) {
      this.currentMarker.setMap(null);
      this.currentMarker = null;
    }
    this.getVehicleLatLng(value);
    /*  trackService.getVechicleById(value).then(({ data }) => {
       this.setState({
         currentDevice: data[0]
       });
       this.currentMarker.setMap(null);
       this.currentMarker = null;
       this.getVehicleLatLng(data[0]);
     }).catch(error => {
       console.error("Error in getVechicleById: ", error);
     }); */
  }
  getMapConfig() {
    let config = {
      zoom: 15
    };
    /* if (Object.keys(this.state.deviceData).length) {
      config = {
        ...config,
        center: {
          lat: parseFloat(this.state.deviceData.lat),
          lng: parseFloat(this.state.deviceData.lng)
        }
      };
    } */
    return config;
  }

  /**
   * Method to create/update marker on map
   * 
   * @param {any} [response=this.state.deviceData] 
   * @memberof Track
   */
  updateMarker(response = this.state.deviceData) {
    try {
      const map = this.mapContainer.getMap();
      let infoWindow = new google.maps.InfoWindow();
      const infoContent = this.getMarkerInfoWindow(response);
      let fillColor = "#2d862d";
      if (response.engineStatus == constants.vehicleOff) {
        fillColor = "#990000";
      } else if (response.engineStatus == constants.vehicleIdle) {
        fillColor = "#2929a3";
      }
      if (this.currentMarker) {
        let icon = {
          ...this.currentMarker.icon,
          fillColor
        };
        infoWindow = this.currentMarker.infoWindow;
        this.currentMarker.setIcon(icon);
        infoWindow.setContent(infoContent);
      } else {
        this.currentMarker = new google.maps.Marker({
          position: new google.maps.LatLng(response.lat, response.lng),
          map: map,
          icon: {
            ...AppUtil.getTraceVehicleIcon(),
            fillColor
          }
        });
        this.currentMarker.item = { ...response };
        this.currentMarker.id = response.deviceId;
        this.currentMarker.infoWindow = infoWindow;
        this.currentMarker.tempLat = response.lat;
        this.currentMarker.tempLang = response.lng;

        infoWindow.setContent(infoContent);
        infoWindow.open(map, this.currentMarker);


        google.maps.event.addListener(this.currentMarker, "click", () => {
          infoWindow.setContent(infoContent);
          infoWindow.open(map, this.currentMarker);
        });

        map.setCenter({ lat: parseFloat(response.lat), lng: parseFloat(response.lng) });
        map.setZoom(16);
      }
      this.calcRoute();
    } catch (error) {
      console.error("Error in create/update marker:::", error);
    }
  }

  getMarkerInfoWindow(item) {
    return `<div class="col col-md-12 marker-info-content">
      <div class="row">
        <div class="col col-md-6 label">Vehicle Number :</div>
        <div class="col col-md-6">${item.vehicleNumber}</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Driver Name :</div>
        <div class="col col-md-6">${item.employeeName}</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Speed :</div>
        <div class="col col-md-6">${item.speed} km</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Latitude :</div>
        <div class="col col-md-6">${item.lat}</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Longitude :</div>
        <div class="col col-md-6">${item.lng}</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Last Track Time :</div>
        <div class="col col-md-6">${item.lastTrackTime}</div>
      </div>
    </div>`;
  }

  /**
   * Method to calculate route
   * 
   * @param {any} [marker=this.currentMarker] 
   * @memberof Track
   */
  calcRoute(marker = this.currentMarker) {
    try {
      this.timerHandle && clearTimeout(this.timerHandle);
      const map = this.mapContainer.getMap();
      if (marker.tempLat != this.state.deviceData.lat && marker.tempLang != this.state.deviceData.lng) {
        console.log("calculating route");
        let path = [{
          lat: parseFloat(marker.tempLat),
          lng: parseFloat(marker.tempLang)
        }, {
          lat: parseFloat(this.state.deviceData.lat),
          lng: parseFloat(this.state.deviceData.lng)
        }];
        this.endLocation = {
          latlng: new google.maps.LatLng(parseFloat(this.state.deviceData.lat), parseFloat(this.state.deviceData.lng))
        };
        this.polyline = new google.maps.Polyline({
          path,
          geodesic: true,
          strokeWeight: 0
        });
        this.polyline.setMap(map);

        //calculate distance
        let distance = this.getDistance(marker.tempLat, marker.tempLang, this.state.deviceData.lat, this.state.deviceData.lng);
        this.step = parseInt(distance / 50);
        if (this.step == 0 || this.step == "0") {
          this.step = 1;
        }
        marker.tempLat = this.state.deviceData.lat;
        marker.tempLang = this.state.deviceData.lng;
        this.startAnimation(marker, map);
      }
    } catch (error) {
      console.error("Error in calculating routes::", error);
    }
  }

  /**
   * start animation
   * 
   * @param {any} marker 
   * @param {any} map 
   * @memberof Track
   */
  startAnimation(marker, map) {
    this.eol = this.polyline.Distance();
    map.setCenter(this.polyline.getPath().getAt(0));
    marker.setPosition(this.polyline.getPath().getAt(0));
    marker.setMap(map);
    this.poly2 = new google.maps.Polyline({
      path: [this.polyline.getPath().getAt(0)],
      strokeWeight: 0
    });

    setTimeout(() => {
      this.animate(1, marker, this.state.currentVehicle, map);
    }, 100);
  }

  /**
   * function to animate marker
   * 
   * @param {any} d 
   * @param {any} markerObj 
   * @param {any} [vehicleId=this.state.currentVehicle] 
   * @memberof Track
   */
  animate(d, markerObj, vehicleId = this.state.currentVehicle, map) {
    if (d > this.eol) {
      map.panTo(this.endLocation.latlng);
      markerObj.setPosition(this.endLocation.latlng);
      //TODO: check this method b4 firing live lat lng
      this.getLiveLatLng();
      return;
    }
    let p = this.polyline.GetPointAtDistance(d);
    map.panTo(p);
    let lastPosn = markerObj.getPosition();
    markerObj.setPosition(p);
    let heading = google.maps.geometry.spherical.computeHeading(lastPosn, p);
    const icon = markerObj.getIcon();
    icon.rotation = heading;
    markerObj.setIcon(icon);
    this.updatePoly(d);

    this.timerHandle = setTimeout(() => { this.animate((d + this.step), markerObj, vehicleId, map); }, 100);
  }

  updatePoly(d) {
    // Spawn a new polyline every 20 vertices, because updating a 100-vertex poly is too slow
    if (this.poly2.getPath().getLength() > 20) {
      this.poly2 = new google.maps.Polyline([this.polyline.getPath().getAt(this.lastVertex - 1)]);
      // map.addOverlay(poly2)
    }

    if (this.polyline.GetIndexAtDistance(d) < this.lastVertex + 2) {
      if (this.poly2.getPath().getLength() > 1) {
        this.poly2.getPath().removeAt(this.poly2.getPath().getLength() - 1);
      }
      this.poly2.getPath().insertAt(this.poly2.getPath().getLength(), this.polyline.GetPointAtDistance(d));
    } else {
      this.poly2.getPath().insertAt(this.poly2.getPath().getLength(), this.endLocation.latlng);
    }
  }
  rad(x) {
    return x * Math.PI / 180;
  }
  /**
   * Method to calculate dsistance between two points
   * 
   * @param {*} p1Lat 
   * @param {*} p1Lng 
   * @param {*} p2Lat 
   * @param {*} p2Lng 
   */
  getDistance(p1Lat, p1Lng, p2Lat, p2Lng) {
    let R = 6378137; // Earth’s mean radius in meter
    let dLat = this.rad(p2Lat - p1Lat);
    let dLong = this.rad(p2Lng - p1Lng);
    let a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.rad(p1Lat)) * Math.cos(this.rad(p2Lat)) *
      Math.sin(dLong / 2) * Math.sin(dLong / 2);
    let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    let d = R * c;
    return d; // returns the distance in meter
  }

  render() {
    return (<div className={style.track}>
      <div className="track-bar">
        {
          this.state.vehicles.length > 0 &&
          <Fragment>
            <SelectField className="vehicle-group"
              floatingLabelFixed
              hintText="Select group"
              value={1}
              maxHeight={200}
              style={{ width: 150 }}
              autoWidth>
              <MenuItem value={1} primaryText="Default" />
            </SelectField>
            <SelectField hintText="Select a vehicle"
              className="vehicle-list"
              floatingLabelFixed
              autoWidth
              style={{ width: 150 }}
              value={this.state.currentVehicle}
              maxHeight={200}
              onChange={this.handleVehicleChange}>
              {
                this.state.vehicles.map(item => (<MenuItem value={item.vehicle_id} key={item.vehicle_id} primaryText={item.vehicle_number} />))
              }
            </SelectField>
          </Fragment>
        }
      </div>
      <MapContainer ref={c => this.mapContainer = c}
        mapConfig={this.getMapConfig()} />
      {
        Object.keys(this.state.deviceData).length &&
        <div className="speedGauge">
          <ReactSpeedometer maxValue={150}
            startColor="#84e184"
            endColor="red"
            segments={12}
            height={200}
            textColor="black"
            needleTransitionDuration={4000}
            needleTransition="easeElastic"
            value={parseInt(this.state.deviceData.speed)}
            valueFormat="d"
          />
        </div>
      }
    </div>)
  }
}
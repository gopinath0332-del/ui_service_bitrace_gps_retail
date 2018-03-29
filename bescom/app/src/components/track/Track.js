import React, { Component } from "react";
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
      this.pollInterval = 3000;
      const currentDevice = queryString.parse(this.props.location.search);
      this.state = {
         currentVehicle: Object.keys(currentDevice).length ? parseInt(currentDevice.id, 10) : null,
         currentDevice: null,
         vehicles: [],
         deviceData: {}
      };
      this.currentMarker = null;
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
   }

   /**
    * Method to track vehicle lat & lng
    * 
    * @memberof Track
    */
   getVehicleLatLng(id = this.state.currentDevice) {
      trackService.getVehicleLatLngById(id).then(({ data }) => {
         const [deviceData = {}] = AppUtil.getDeviceDetails(data, this.props.deviceDetails);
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
         trackService.getVehicleLiveLatLng(this.state.currentDevice, this.state.deviceData.timeString).then(({ data }) => {
            const [deviceData = {}] = AppUtil.getDeviceDetails(data, this.props.deviceDetails);
            this.setState({ deviceData });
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

         this.state.currentVehicle && trackService.getVechicleById(this.state.currentVehicle).then(({ data }) => {
            this.setState({
               currentDevice: data[0]
            });
         }).catch(error => {
            console.error("Error in getVechicleById: ", error);
         })
      } catch (error) {
         console.error("Error in initializing track:::", error);
      }
   }

   handleVehicleChange(event, index, value) {
      this.setState({
         currentVehicle: value
      });
      trackService.getVechicleById(value).then(({ data }) => {
         this.setState({
            currentDevice: data[0]
         });
         this.getVehicleLatLng(data[0]);
      }).catch(error => {
         console.error("Error in getVechicleById: ", error);
      });
   }
   getMapConfig() {
      let config = {
         zoom: 17
      };
      if (Object.keys(this.state.deviceData).length) {
         config = {
            ...config,
            center: {
               lat: parseFloat(this.state.deviceData.lat),
               lng: parseFloat(this.state.deviceData.lng)
            }
         };
      }
      return config;
   }

   onMarkerCreated(marker) {
      this.currentMarker = marker;
   }

   render() {
      return (<div className={style.track}>
         <div className="track-bar">
            {
               this.state.vehicles.length > 0 &&
               <SelectField hintText="Select a vehicle"
                  className="vehicle-list"
                  floatingLabelFixed
                  value={this.state.currentVehicle}
                  maxHeight={200}
                  onChange={this.handleVehicleChange}>
                  {
                     this.state.vehicles.map(item => (<MenuItem value={item.id} key={item.id} primaryText={item.vehicleNumber} />))
                  }
               </SelectField>
            }
         </div>
         <div className="map-container">
            {
               Object.keys(this.state.deviceData).length > 0 ?
                  <MapContainer ref={c => this.mapContainer = c}
                     makerDetails={[this.state.deviceData]}
                     onMarkerCreated={this.onMarkerCreated}
                     mapConfig={this.getMapConfig()} /> :
                  <Loader />
            }
         </div>
         {
            Object.keys(this.state.deviceData).length &&
            <div className="speedGauge">
               <ReactSpeedometer maxValue={150}
                  startColor="yellow"
                  endColor="red"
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
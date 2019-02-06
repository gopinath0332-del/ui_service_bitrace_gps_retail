import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";

import { getTrackDetails, getTrackLatLng, getDeviceData } from "../../services/dashboardService";
import AppUtilities from "../../util/appUtil";

import * as actions from "../../actions/actions";
import MapContainer from "../maps/MapContainer";
import Summary from "./Summary";

import style from "./dashboard.less";

/**
 * Dashboard component
 *
 * @class Dashboard
 * @extends {Component}
 */
@connect((store) => {
  return {
    ...store.dashboard
  }
})
@autobind
class Dashboard extends Component {

  markers = [];
initialCenter = {};
  constructor(args) {
    super(args);
    this.continuePoll = true;
    this.pollInterval = 10000;
    this.state = {
      deviceDetails: {},
      deviceLatLng: [],
      makerDetails: [],
      vehicles: [],
      center: {},
      activeMaker: {}
    };
  }


  componentDidMount() {
    this.updateTrackLatLng();
  }

  componentDidUpdate(prevProps, prevState, ) {
    if (prevProps.markerFilter != this.props.markerFilter) {
      const map = this.mapContainer.getMap();
      const [marker = null] = this.getMarkers();
      if(marker){
        const position = new google.maps.LatLng(parseFloat(marker.lat),parseFloat(marker.lng));
        map.panTo(position);
      }
    }
  }

  componentWillUnmount() {
    // Terminate poll cycle once component removed.
    this.continuePoll = false;

    this.markers = [];

    //Uncomment below line if dashboard need to reset to original state
    // this.props.dispatch(actions.resetDashboard());
  }

  componentDidCatch(error, info) {
    console.log("Error in dashboard:::", error);
  }

  onMapCreated(map){
     Object.keys(this.initialCenter).length > 0  && map.setCenter(this.initialCenter);
  }

  /**
   * Method to update Lat and Lang and calculate marker details.
   * @memberof Dashboard
   */
  updateTrackLatLng() {
    if (this.continuePoll) {
      getTrackLatLng().then(({
        data
      }) => {
        console.log("data", data);
        const newData = [{"vehicle_id":11,"group_id":0,"vehicle_number":"TN05-AA-2211","gps_device_id":9,"user_id":0,"driver_name":"Murugan","latitude":"13.112782","longitude":"80.225075","speed":0,"status":"00","recorded_at":"2019-02-04 19:39:07.0"},{"vehicle_id":12,"group_id":0,"vehicle_number":"TN05-AA-1122","gps_device_id":10,"user_id":0,"driver_name":"Karhik","latitude":"13.0891","longitude":"80.2096","speed":0,"status":"00","recorded_at":"2019-02-04 14:54:22.0"},{"vehicle_id":17,"group_id":0,"vehicle_number":"TN-05-BT-3244","gps_device_id":15,"user_id":0,"driver_name":"","latitude":"13.12129166666666666","longitude":"080.12673833333333334","speed":0,"status":"00","recorded_at":"2019-02-04 23:14:54.0"}];
        const makerDetails = AppUtilities.getMarkerDetails(newData);
        const [marker] = makerDetails;
        let stateData = {
          vehicles: data
        };
        if (Object.keys(this.state.center).length == 0) {
          stateData["center"] = {
            lat: parseFloat(marker.lat),
            lng: parseFloat(marker.lng)
          };
          const map = this.mapContainer.getMap();
          map && map.setCenter({
            lat: parseFloat(marker.lat),
            lng: parseFloat(marker.lng)
          });
          if (Object.keys(this.initialCenter).length == 0){
            this.initialCenter = {
              lat: parseFloat(marker.lat),
              lng: parseFloat(marker.lng)
            };
          }
        }
        if (Object.keys(this.state.center).length && (parseFloat(marker.lat) != this.state.center.lat || parseFloat(marker.lng) != this.state.center.lng)) {
          const map = this.mapContainer.getMap();
          map.setCenter(this.state.center);
        }
        this.setState(stateData, () => {
          this.setState({
            makerDetails
          });
        });
      }).catch(error => {
        console.error("Error in getting track lat lang details :::", error);
      });

      // start next poll once update done.
      setTimeout(() => {
        this.updateTrackLatLng();
      }, this.pollInterval);
    }
  }

  redirectTrack(data) {
    this.props.history.push(`/track?id=${data.vehicleId}`);
  }

  redirectTrace(data) {
    this.props.history.push(`/trace?id=${data.vehicleId}`);
  }

  /**
   * Method to return markers based on filter selected on summary
   *
   * @returns [Array of marker objects]
   * @memberof Dashboard
   */
  getMarkers() {
    setTimeout(() => {
      document.querySelectorAll("img[src*='carStop.png'").forEach(function (el) {
        el.classList.remove("rotate-marker");
      });
      document.querySelectorAll("img[src*='carStart.png'").forEach(function (el) {
        el.classList.add("rotate-marker");
      });
      document.querySelectorAll("img[src*='carIdle.png'").forEach(function (el) {
        el.classList.remove("rotate-marker");
      });
    }, 300);
    return this.props.markerFilter === "all" ?
      this.state.makerDetails :
      this.state.makerDetails.filter(item => item.engineStatus === this.props.markerFilter);
  }

  onInfoClose() {
    this.props.dispatch(actions.hideMarkerInfo());
  }

  onMarkerCreated(marker) {
    this.markers.push(marker);
  }

  getMapProps() {
    const props = {
      makerDetails: this.getMarkers(),
      onInfoClose: this.onInfoClose,
      onMarkerCreated: this.onMarkerCreated,
      onMapCreated: this.onMapCreated,
      ref: c => this.mapContainer = c,
      showButtonOptions: true,
      onTrack: this.redirectTrack,
      onTrace: this.redirectTrace
    };
    if (Object.keys(this.props.markerInfo)) {
      const marker = this.markers.filter(item => item.item.vehicleId == this.props.markerInfo.vehicleId);
      if (marker.length) {
        const activeMaker = marker[marker.length - 1];
        props["activeMarker"] = activeMaker;
      }
    }
    return props;
  }

  render() {
    const baseClass = ["col", "col-md-12", "dashboard", style.dashboard].join(" ");
    return (<div className={baseClass}
      ref={c => this.mapDom = c} >
      <div className="map-container" >
        <MapContainer {...this.getMapProps()} />
      </div>
      <Summary makerDetails={this.state.makerDetails}
        onTrack={this.redirectTrack}
        onTrace={this.redirectTrace} />
    </div>
    )
  }
}

export default withRouter(Dashboard);


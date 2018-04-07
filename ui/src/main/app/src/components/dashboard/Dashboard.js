import React, {
  Component
} from "react";
import {
  withRouter
} from "react-router-dom";
import {
  autobind
} from 'core-decorators';
import {
  connect
} from "react-redux";

import {
  getTrackDetails,
  getTrackLatLng,
  getDeviceData
} from "../../services/dashboardService";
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

  constructor(args) {
    super(args);
    this.continuePoll = true;
    this.pollInterval = 10000;
    this.state = {
      deviceDetails: {},
      deviceLatLng: [],
      makerDetails: [],
      vehicles: [],
      center: {

      }
    };
  }


  componentDidMount() {
    /* getTrackDetails().then(({ data }) => {
      this.setState({
        deviceDetails: data
      });
      this.props.dispatch(actions.setDeviceDetails(data));
    }).catch(error => {
      console.error("Error in getting track details :::", error);
    }); */
    this.updateTrackLatLng();
  }

  componentDidUpdate(prevProps, prevState, ) {

  }

  componentWillUnmount() {
    // Terminate poll cycle once component removed.
    this.continuePoll = false;

    //Uncomment below line if dashboard need to reset to original state
    // this.props.dispatch(actions.resetDashboard());
  }

  componentDidCatch(error, info) {
    console.log("Error in dashboard:::", error);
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
        const makerDetails = AppUtilities.getMarkerDetails(data);
        const [marker] = makerDetails;
        let stateData = {
          vehicles: data
        };
        if (Object.keys(this.state.center).length == 0) {
          stateData["center"] = {
            lat: parseFloat(marker.lat),
            lng: parseFloat(marker.lng)
          }
          const map = this.mapContainer.getMap();
          map.setCenter({
            lat: parseFloat(marker.lat),
            lng: parseFloat(marker.lng)
          });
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
    return this.props.markerFilter === "all" ?
      this.state.makerDetails :
      this.state.makerDetails.filter(item => item.engineStatus === this.props.markerFilter);
  }

  render() {
    const baseClass = ["col", "col-md-12", "dashboard", style.dashboard].join(" ");
    return ( <
      div className = {
        baseClass
      }
      ref = {
        c => this.mapDom = c
      } >
      <
      div className = "map-container" >
      <
      MapContainer makerDetails = {
        this.getMarkers()
      }
      ref = {
        c => this.mapContainer = c
      }
      showButtonOptions = {
        true
      }
      onTrack = {
        this.redirectTrack
      }
      onTrace = {
        this.redirectTrace
      }
      /> <
      /div> <
      Summary makerDetails = {
        this.state.makerDetails
      }
      onTrack = {
        this.redirectTrack
      }
      onTrace = {
        this.redirectTrace
      }
      /> <
      /div>
    )
  }
}

export default withRouter(Dashboard);


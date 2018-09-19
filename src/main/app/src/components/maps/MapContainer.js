import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { withRouter } from "react-router-dom";


import ReactMap from "./ReactMaps";
import MapMarker from "./MapMarker";
import MapInfoWindow from "./MapInfoWindow";
import InfoContent from "./InfoContent";
import util from "../../util/appUtil";
import style from "./maps.less";

/**
 * Map container class for google maps. This class is exposed for usage.
 *
 * @class MapContainer
 * @extends {Component}
 */
@autobind
class MapContainer extends Component {
  constructor(args) {
    super(args);
    this.state = {
      position: {
        lat: 0,
        lng: 0
      },
      showingInfoWindow: false,
      activeMarker: {},
      selectedPlace: {},
      makerDetails: [],
      showMore: false
    };
    this.gMap = null;
  }
  componentDidMount() {
    this.setState({
      position: {
        lat: util.getDefaultLat(),
        lng: util.getDefaultLng()
      }
    });
  }

  componentDidUpdate(prevProps) {
    //TODO: need to check array elements difference.
    if (prevProps.makerDetails.length !== this.props.makerDetails.length) {
      this.setState({
        makerDetails: this.props.makerDetails
      });
    }
    if(this.props.activeMarker != prevProps.activeMarker){
      this.setState({
        activeMarker: this.props.activeMarker || {},
        showingInfoWindow: this.props.activeMarker ? true : false,
        selectedPlace: {
          item: this.props.activeMarker ? this.props.activeMarker.item : {}
        }
      });
    }
  }

  componentDidCatch(error, info) {
    console.error("Error in map container:::", error);
  }

  /**
   * Marker click handler
   *
   * @param {any} props
   * @param {any} marker
   * @param {any} e
   * @memberof MapContainer
   */
  onMarkerClick(props, marker, e) {
    this.setState({
      selectedPlace: props,
      activeMarker: marker,
      showingInfoWindow: true
    });
  }

  onMarkerHover(props, marker, e) {
    this.setState({
      selectedPlace: props,
      activeMarker: marker,
      showingInfoWindow: true
    });
  }

  onInfoClose() {
    this.setState({
      selectedPlace: {},
      activeMarker: {},
      showingInfoWindow: false,
      showMore: false
    });
    this.props.onInfoClose & this.props.onInfoClose();
  }

  onInfoOpen() { }


  handleViewMore() {
    this.setState({
      showMore: !this.state.showMore
    });
  }

  handleTrack(data) {
    this.props.onTrack && this.props.onTrack(data);
  }


  handleTrace(data) {
    this.props.onTrace && this.props.onTrace(data);
  }

  onMarkerCreated(marker) {
    this.props.onMarkerCreated && this.props.onMarkerCreated(marker);
  }

  onMapCreated(map) {
    this.gMap = map;
    this.props.onMapCreated && this.props.onMapCreated(map);
  }

  getMap() {
    return this.gMap;
  }

  render() {
    return (
      <div className={style.mapContainer}>
        <ReactMap {...this.props} onMapCreated={this.onMapCreated}>
          {
            this.props.makerDetails.map((item, index) => {
              const position = {
                lat: parseFloat(item.lat),
                lng: parseFloat(item.lng)
              };
              return <MapMarker position={position}
                item={item}
                onMarkerCreated={this.onMarkerCreated}
                key={index}
                title={item.vehicleNumber}
                onClick={this.onMarkerClick}
                onHover={this.onMarkerHover} />
            })
          }
          <MapInfoWindow
            marker={this.state.activeMarker}
            visible={this.state.showingInfoWindow}
            onOpen={this.onInfoOpen}
            onClose={this.onInfoClose}>
            <InfoContent info={this.state.selectedPlace}
              showMore={this.state.showMore}
              showButtonOptions={this.props.showButtonOptions}
              onViewMore={this.handleViewMore}
              onTrack={this.handleTrack}
              onTrace={this.handleTrace}
            />
          </MapInfoWindow>
        </ReactMap>
      </div>
    )
  }
}

MapContainer.defaultProps = {
  makerDetails: [],
  showButtonOptions: false
};


export default MapContainer;

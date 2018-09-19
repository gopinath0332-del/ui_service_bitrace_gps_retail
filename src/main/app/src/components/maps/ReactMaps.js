import React, { Component } from "react";
import { autobind } from 'core-decorators';

import Loader from "../view/Loader";
import util from "../../util/appUtil";

/**
 * Class to create google maps.
 *
 * @export
 * @class Maps
 * @extends {Component}
 */
@autobind
export default class Maps extends Component {
  map = null;
  config = {
    center: {
      lat: util.getDefaultLat(),
      lng: util.getDefaultLng()
    },
    zoom: 12,
    mapTypeId: google.maps.MapTypeId.ROADMAP,
    mapTypeControl: true,
    mapTypeControlOptions: {
      style: google.maps.MapTypeControlStyle.VERTICAL_BAR,
      position: google.maps.ControlPosition.TOP_RIGHT
    },
  };

  constructor(args) {
    super(args);
    this.state = {
      currentLocation: {
        ...this.config.center
      },
      zoom: this.config.zoom,
      isMapLoaded: false
    };
  }

  loadMap() {
    try {
      const { maps } = google;
      //default map config
      const mapConfig = {
        zoom: this.state.zoom,
        ...this.config,
        ...this.props.mapConfig
      };
      this.map = new maps.Map(this.node, mapConfig);
      // maps.event.trigger(this.map, 'ready');
      maps.event.addListenerOnce(this.map, 'idle', () => {
        this.setState({
          isMapLoaded: true
        });
        this.props.onMapCreated(this.map);
      });
    } catch (e) {
      console.error("error in loading map ", e);
    }
  }

  renderChildren() {
    const { children } = this.props;
    if (!children)
      return;
    return React.Children.map(children, c => {
      return React.cloneElement(c, {
        map: this.map,
        google: google,
        mapCenter: this.state.currentLocation
      });
    });
  }

  componentDidMount() {
    this.loadMap();
  }

  componentWillReceiveProps(nextProps){
    if(nextProps.mapConfig){
      if ((nextProps.mapConfig.center && (nextProps.mapConfig.center.lat != this.state.currentLocation.lat || nextProps.mapConfig.center.lng != this.state.currentLocation.lng))){
        // update map center
        this.map.setCenter(new google.maps.LatLng(nextProps.mapConfig.center.lat, nextProps.mapConfig.center.lng));
        this.setState({
          currentLocation: {
            ...nextProps.mapConfig.center
          }
        });
      }

      //update map zoom
      if (nextProps.mapConfig.zoom != this.state.zoom) {
        this.map.setZoom(nextProps.mapConfig.zoom);
        this.setState({
          zoom: nextProps.mapConfig.zoom
        });
      }
    }
  }

  componentDidUpdate(prevProps, prevState) {
   /*  if (prevProps.mapConfig) {
      //update map center
      if ((prevProps.mapConfig.center && (prevProps.mapConfig.center.lat != this.props.mapConfig.center.lat || prevProps.mapConfig.center.lng != this.props.mapConfig.center.lng))) {
        console.log("update centr");
        this.map.setCenter(new google.maps.LatLng(this.props.mapConfig.center.lat, this.props.mapConfig.center.lng));
      }
      if (prevProps.mapConfig.zoom != this.props.mapConfig.zoom) {
        this.map.setZoom(this.props.mapConfig.zoom);
      }
     }*/
  }

  render() {
    return (
      <div className="map-node" ref={c => this.node = c}>
        <Loader/>
        {this.state.isMapLoaded && this.renderChildren()}
      </div>
    )
  }
}

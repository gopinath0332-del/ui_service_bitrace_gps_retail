import React, { Component } from "react";
import { autobind } from 'core-decorators';


/**
 * class to creat markers in map.
 * 
 * @export
 * @class Marker
 * @extends {Component}
 */
@autobind
export default class Marker extends Component {
  marker = null;

  renderMarker(props = this.props) {
    let {
      map,
      google,
      position,
      title = "",
      onClick,
      onHover,
      item = {}
    } = props;
    if (!google)
      return;
    const config = {
      map: map,
      position: position,
      title,
      icon: item.icon ? `resources/resources/images/${item.icon}` : item.gIcon
    };
    this.marker = new google.maps.Marker(config);
    if (onClick) {
      this.marker.addListener("click", (e) => {
        onClick(this.props, this.marker, e);
      });
    }
    if(item.events && item.events.length){
      if(item.events.some(t=>t == "mouseover")){
        this.marker.addListener("mouseover", (e) => {
          onHover(this.props, this.marker, e);
        });
      }
    }
    this.props.onMarkerCreated && this.props.onMarkerCreated(this.marker);

    // custom marker data
    this.marker.id = item.deviceId;
    this.marker.tempLat = position.lat;
    this.marker.tempLang = position.lng;
    this.marker.item = {...item};
  }

  componentDidMount() {
    this.renderMarker();
  }


  componentDidUpdate(prevProps) {
    if (this.props.position.lat !== prevProps.position.lat || this.props.position.lng !== prevProps.position.lng || (this.props.item && (this.props.item.icon !== prevProps.item.icon || this.props.item.engineStatus !== prevProps.item.engineStatus))) {
      if (this.marker) {
        this.marker.setMap(null);
      }
      this.renderMarker();
    }
  }

  componentWillUnmount() {
    if (this.marker) {
      this.marker.setMap(null);
    }
  }

  render() {
    return null;
  }
}


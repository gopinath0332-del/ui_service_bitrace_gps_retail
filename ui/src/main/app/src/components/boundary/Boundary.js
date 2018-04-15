import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { Card, CardActions, CardHeader, CardText, Checkbox, TextField } from 'material-ui';

import MapContainer from "../maps/MapContainer";

import style from "./boundary.less";

@autobind
class Boundary extends Component {
  markers = [];
  constructor(args) {
    super(args);
    this.state = {
      enableSpeedAlert: false,
      isSpeedExpanded: false,
      enableFenceAlert: false,
      speedLimit: 0,
      lat: "",
      lng: "",
      radius: 0,
      radiusError: ""
    };
  }
  onSpeedAlert() {
    this.setState({
      enableSpeedAlert: !this.state.enableSpeedAlert
    });
  }
  onFenceAlert() {
    this.setState({
      enableFenceAlert: !this.state.enableFenceAlert
    });
  }
  onSpeedChange(evt, speedLimit) {
    this.setState({ speedLimit });
  }
  onExpandChange(isSpeedExpanded) {
    this.setState({ isSpeedExpanded });
  }
  onRadiusChange(evt, radius) {
    let radiusError = "";
    if(isNaN(radius)){
      radiusError= "Invalid Radius";
    }
    this.setState({ radius,radiusError });
  }
  getMapProps() {
    return {
      zoom: 12,
      center: {
        lat: 13.0827,
        lng: 80.2707
      }
    }
  }
  onMapCreated() {
    this.initAutoComplete();
    const map = this.mapContainer.getMap();
    map.setOptions({ draggableCursor: 'crosshair' });
    google.maps.event.addListener(map, "click", (e) => {
      const location = e.latLng;
      this.markers.forEach(marker => marker.setMap(null));
      this.markers = [];
      this.markers.push(new google.maps.Marker({
        map: map,
        position: location
      }));
      map.setCenter(location);
      map.setZoom(14);
      this.setState({
        lat: parseFloat(location.lat()).toFixed(4),
        lng: parseFloat(location.lng()).toFixed(4)
      });
    });
  }
  initAutoComplete() {
    try {
      const map = this.mapContainer.getMap();
      let input = document.createElement("input");
      input.setAttribute("class", "form-control map-search");
      input.setAttribute("placeholder", "Search place...");
      let searchBox = new google.maps.places.SearchBox(input);
      map.controls[google.maps.ControlPosition.TOP_LEFT].push(input);

      map.addListener('bounds_changed', function () {
        searchBox.setBounds(map.getBounds());
      });

      searchBox.addListener('places_changed', () => {
        let places = searchBox.getPlaces();
        if (places.length == 0) {
          return;
        }
        this.markers.forEach(marker => marker.setMap(null));
        this.markers = [];

        let bounds = new google.maps.LatLngBounds();
        places.forEach(place => {
          if (!place.geometry) {
            console.log("Returned place contains no geometry");
            return;
          }
          this.markers.push(new google.maps.Marker({
            map: map,
            title: place.name,
            position: place.geometry.location
          }));
          this.setState({
            lat: parseFloat(place.geometry.location.lat()).toFixed(4),
            lng: parseFloat(place.geometry.location.lng()).toFixed(4)
          });
          if (place.geometry.viewport) {
            bounds.union(place.geometry.viewport);
          } else {
            bounds.extend(place.geometry.location);
          }
        });
        map.fitBounds(bounds);
      });

    } catch (error) {
      console.error("Error in creating auto complete:::", error);
    }
  }
  getMarkerPosition() {
    let position = {
      lat: "",
      lng: ""
    };
    try {
      if (this.markers.length) {
        const [marker] = this.markers;
        console.log(marker);
      }
    } catch (error) {
      console.error("Error in getting marker position::", error);
    }
    return position;
  }
  render() {
    const baseClass = [style.boundary, "col col-md-12 container"].join(" ");
    return (
      <div className={baseClass}>
        <Card initiallyExpanded={false}
          className="cards"
          onExpandChange={this.onExpandChange}>
          <CardHeader
            title="Speed Settings"
            actAsExpander={true}
            showExpandableButton={true} />
          <CardText expandable={true}>
            <Checkbox label="Enable Alert"
              checked={this.state.enableSpeedAlert}
              onCheck={this.onSpeedAlert} />
            <TextField floatingLabelText="Speed Limit"
              value={this.state.speedLimit}
              style={{ width: 100 }}
              onChange={this.onSpeedChange} />
            <span>Km</span>
          </CardText>
        </Card>
        <Card initiallyExpanded={true} className="cards">
          <CardHeader title="Geo Fence" />
          <CardText expandable={true}>
            <Checkbox label="Enable Alert"
              checked={this.state.enableFenceAlert}
              onCheck={this.onFenceAlert} />
            <div className="boundary-prop">
              <TextField floatingLabelText="Source Lattitude"
                className="map-fields"
                inputprops={{ readOnly: true }}
                value={this.state.lat}
                style={{ width: 200 }} />
              <TextField floatingLabelText="Source Longitude"
                className="map-fields"
                inputProps={{ readOnly: true }}
                value={this.state.lng}
                style={{ width: 200 }} />
              <TextField floatingLabelText="Radius"
                className="map-fields"
                value={this.state.radius}
                style={{ width: 200 }}
                errorText={this.state.radiusError}
                onChange={this.onRadiusChange} />
              <span>Km</span>
            </div>
            <div className="map-container"
              style={{
                height: this.state.isSpeedExpanded ? "40vh" : "60vh"
              }}>
              <MapContainer ref={t => this.mapContainer = t}
                onMapCreated={this.onMapCreated}
                mapConfig={this.getMapProps()} />
            </div>
          </CardText>
        </Card>
      </div>
    )
  }
}

export default withRouter(Boundary);

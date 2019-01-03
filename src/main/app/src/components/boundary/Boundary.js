import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { Card, CardActions, CardHeader, CardText, Checkbox, TextField, SelectField, MenuItem, CircularProgress } from 'material-ui';
import { Alert } from "react-bootstrap";

import MapContainer from "../maps/MapContainer";
import util from "../../util/appUtil";

import * as boundaryService from "../../services/boundaryService";
import style from "./boundary.less";

import AppUtil from "../../util/appUtil";

@autobind
class Boundary extends Component {
  markers = [];
  circle = null;
  constructor(args) {
    super(args);
    this.state = {
      loader: false,
      enableSpeedAlert: false,
      isSpeedExpanded: false,
      vehicles: [],
      vehicleError: "",
      currentVehicle: null,
      enableFenceAlert: false,
      speedLimit: 0,
      lat: "",
      lng: "",
      radius: 1,
      radiusError: "",
      alertStatus: "success",
      alertMsg: ""
    };
  }
  handleVehicleChange(event, index, value) {
    this.setState({
      currentVehicle: value,
      loader: true,
      vehicleError: ""
    });
    const selectedVehicle = this.state.vehicles.find(item => item.vehicle_id == value);
    boundaryService.getFence(selectedVehicle.vehicle_number).then(({ data }) => {
      this.setState({
        loader: false,
        enableFenceAlert: data.boudary_check,
        radius: data.boundary_radius,
        speedLimit: data.speedlimit,
        enableSpeedAlert: data.speedlimit_check,
        lat: data.boudary_lat || "",
        lng: data.boudary_long || ""
      }, () => {
        this.drawCircle();
        const map = this.mapContainer.getMap();
        this.markers.forEach(marker => marker.setMap(null));
        this.markers = [];
        this.markers.push(new google.maps.Marker({
          position: {
            lat: parseFloat(this.state.lat),
            lng: parseFloat(this.state.lng)
          },
          map: map,
          title: 'Hello World!'
        }));
      });

    }).catch(error => {
      console.error("Error in getting fence details:::", error);
      this.setState({
        loader: false
      });
    });
  }
  componentDidMount() {
    boundaryService.getBoundaryVehicles().then(({ data }) => {
      this.setState({ vehicles: data });
    }).catch(e => {
      console.error("Error in getting vehicles ", e);
    });
  }
  onSpeedAlert() {
    if (!this.state.currentVehicle) {
      this.setState({
        vehicleError: "Select a vehicle"
      });
      return;
    }
    this.setState({
      enableSpeedAlert: !this.state.enableSpeedAlert
    });
  }
  onFenceAlert() {
    if (!this.state.currentVehicle) {
      this.setState({
        vehicleError: "Select a vehicle"
      });
      return;
    }
    this.setState({
      enableFenceAlert: !this.state.enableFenceAlert
    });
  }
  onSpeedChange(evt, speedLimit) {
    if (!this.state.currentVehicle) {
      this.setState({
        vehicleError: "Select a vehicle"
      });
      return;
    }
    this.setState({ speedLimit });
  }
  onExpandChange(isSpeedExpanded) {
    this.setState({ isSpeedExpanded });
  }
  onRadiusChange(evt, radius) {
    if (!this.state.currentVehicle) {
      this.setState({
        vehicleError: "Select a vehicle"
      });
      return;
    }
    let radiusError = "";
    if (isNaN(radius)) {
      radiusError = "Invalid Radius";
    }
    this.setState({ radius, radiusError });
    this.drawCircle(radius);
  }
  getMapProps() {
    return {
      zoom: 12,
      center: {
        lat: util.getDefaultLat(),
        lng: util.getDefaultLng()
      }
    };
  }
  onMapCreated() {
    this.initAutoComplete();
    const map = this.mapContainer.getMap();
    map.setOptions({ draggableCursor: 'crosshair' });
    google.maps.event.addListener(map, "click", (e) => {
      if (this.state.currentVehicle) {
        const location = e.latLng;
        this.markers.forEach(marker => marker.setMap(null));
        this.markers = [];
        this.markers.push(new google.maps.Marker({
          map: map,
          position: location
        }));
        // map.setCenter(location);
        // map.setZoom(14);
        this.setState({
          lat: parseFloat(location.lat()).toFixed(4),
          lng: parseFloat(location.lng()).toFixed(4)
        }, () => {
          this.drawCircle();
        });
      } else {
        this.setState({
          vehicleError: "Select a vehicle"
        });
      }
    });
  }
  /**
   * Method to draw circle for geo fencing
   *
   * @param {any} [radius=this.state.radius]
   * @memberof Boundary
   */
  drawCircle(radius = this.state.radius) {
    try {
      if (this.state.lat && this.state.lng && this.state.currentVehicle) {
        const map = this.mapContainer.getMap();
        this.circle && this.circle.setMap(null);
        this.circle = new google.maps.Circle({
          strokeColor: '#0033cc',
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: '#99b3ff',
          fillOpacity: 0.35,
          map: map,
          center: {
            lat: parseFloat(this.state.lat),
            lng: parseFloat(this.state.lng)
          },
          radius: parseInt(radius) * 1000
        });
      } else {
        this.circle && this.circle.setMap(null);
        if (!this.state.currentVehicle) {
          this.setState({
            vehicleError: "Select a vehicle"
          });
          return;
        }
      }
    } catch (error) {
      console.error("Error in drawing circle ", error);
    }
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
        if (!this.state.currentVehicle) {
          this.setState({
            vehicleError: "Select a vehicle"
          });
          return;
        }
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
          }, () => {
            this.drawCircle();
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
  applyBoundry() {
    if (!this.state.currentVehicle) {
      this.setState({ vehicleError: "Select a vehicle" });
      return;
    }
    this.setState({ loader: true });
    const vehicle = this.state.vehicles.find(item => item.vehicle_id == this.state.currentVehicle);
    const payload = {
      "vehicle_id": this.state.currentVehicle,
      "speedlimit": parseInt(this.state.speedLimit),
      "boudary_check": this.state.enableFenceAlert,
      "speedlimit_check": this.state.enableSpeedAlert,
      "boudary_lat": `${this.state.lat}`,
      "boudary_long": `${this.state.lng}`,
      "boundary_radius": parseInt(this.state.radius),
      "vehicle_number": vehicle.vehicle_number
    };
    boundaryService.updateFence(payload).then(({ data }) => {
      this.showAlert("Update success");
      this.setState({ loader: false });
    }).catch(error => {
      this.showAlert("Failed to update", "warning");
      this.setState({ loader: false });
    });
  }

  showAlert(alertMsg = "", alertStatus = "success") {
    this.setState({ alertMsg, alertStatus });
    setTimeout(() => {
      this.setState({ alertMsg: "" });
    }, 2000)
  }

  render() {
    const baseClass = [style.boundary, "col col-md-12 container"].join(" ");
    return (
      <div className={baseClass}>
        <div className="vehicle-holder">
          <SelectField hintText="Select a vehicle"
            className="vehicle-list"
            floatingLabelFixed
            value={this.state.currentVehicle}
            maxHeight={200}
            style={{ width:  AppUtil.dropdownWidth}}
            autoWidth
            errorText={this.state.vehicleError}
            onChange={this.handleVehicleChange}>
            {
              this.state.vehicles.map(item => (<MenuItem value={item.vehicle_id} key={item.vehicle_id} primaryText={item.vehicle_number} />))
            }
          </SelectField>
          <button className="btn btn-primary boundary-apply"
            onClick={this.applyBoundry}>Apply</button>
          {this.state.loader &&
            <CircularProgress size={30}
              style={{ top: 5, left: 10 }} />
          }
          {
            this.state.alertMsg && <Alert bsStyle={this.state.alertStatus} className="alert-status" >{this.state.alertMsg}</Alert>
          }
        </div>
        <Card initiallyExpanded={false}
          className="cards speed-settings"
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
                inputprops={{ readOnly: true }}
                value={this.state.lng}
                style={{ width: 200 }} />
              <TextField floatingLabelText="Radius"
                className="map-fields"
                value={this.state.radius}
                style={{ width: 100 }}
                errorText={this.state.radiusError}
                onChange={this.onRadiusChange} />
              <span>Km</span>
            </div>
            <div className="map-container"
              style={{
                height: "42vh"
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

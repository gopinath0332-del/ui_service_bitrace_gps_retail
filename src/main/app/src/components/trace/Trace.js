import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import queryString from "query-string";
import classNames from "classnames";
import { SelectField, MenuItem, DatePicker, TimePicker } from 'material-ui';
import moment from "moment";
import { Button } from "react-bootstrap";

import style from "./trace.less";

import MapContainer from "../maps/MapContainer";
import Table from "../table/Table";
import AppUtil from "../../util/appUtil";

import * as trackService from "../../services/trackService";
import * as traceService from "../../services/traceServices";



@connect((store) => {
  return {
    ...store.app
  }
})
@autobind
export default class Trace extends Component {

  defaultStartDate = moment().format("YYYY/MM/DD") + " 00:00:00";

  defaultEndDate = moment().format("YYYY/MM/DD") + " 23:30:00";

  tempParts = [];

  endLocation = {};

  polylineObj = null;

  poly2Obj = null;

  eol = null;

  step = 10;

  tick = 100;

  stepnum = 10;

  lastStep = 0;

  lastVertex = 1;

  viewStep = 0;

  speed = "";

  markerObj = new google.maps.Marker();

  timerHandle = null;

  constructor(args) {
    super(args);
    let currentVehicle = queryString.parse(this.props.location.search);
    currentVehicle = Object.keys(currentVehicle).length ? parseInt(currentVehicle.id, 10) : null;
    this.state = {
      currentVehicle,
      showTable: currentVehicle != null,
      vehicles: [],
      markers: [],
      deviceData: {},
      traceHistory: [],
      isPlaying: false,
      isPaused: false,
      isStop: false,
      showFilter: false,
      filterApplied: false,
      tableData: [],
      selectedDate: new Date(),
      startTime: null,
      endTime: null,
      currentPlace: {},
      vehicleErrorMsg: ""
    };
  }

  componentWillMount() {
    this.initTrace();
  }

  componentWillUnmount() {
    this.timerHandle && clearTimeout(this.timerHandle);
  }

  componentDidCatch(error, info) {
    console.error("Error in trace component::", error);
  }

  /**
   * Method to get all vehicles
   *
   * @param {any} [id=this.state.currentDevice]
   * @memberof Trace
   */
  getVehicleLatLng(id = this.state.currentVehicle) {
    trackService.getVehicleLatLngById(id).then(({ data }) => {
      const deviceData = AppUtil.getDeviceDetails(data, this.state.vehicles);
      this.setState({ deviceData });
    }).catch(error => {
      console.error("Error in getVehicleLatLngById:::", error);
    });
  }

  /**
   * Method to get trace history of vehicle by id
   *
   * @param {any} [vehicleId=this.state.currentVehicle]
   * @memberof Trace
   */
  getTraceHistory(vehicleId = this.state.currentVehicle) {
    const startDate = this.state.startTime ? `${moment(this.state.selectedDate).format("YYYY-MM-DD")} ${moment(this.state.startTime).format("HH:mm:ss")}` : moment(this.state.selectedDate).startOf('day').format("YYYY-MM-DD HH:mm:ss");
    const endDate = this.state.endTime ? `${moment(this.state.selectedDate).format("YYYY-MM-DD")} ${moment(this.state.endTime).format("HH:mm:ss")}` : moment(this.state.selectedDate).endOf('day').format("YYYY-MM-DD HH:mm:ss");
    traceService.getTraceHistory(vehicleId, startDate, endDate)
      .then(({ data }) => {
        this.setState({
          traceHistory: data
        });
        this.renderTraceRoute(data);
      })
      .catch(error => {
        console.error("Error in getting trace history:::", error);
        this.setState({
          traceHistory: [],
          tableData: []
        })
        this.renderTraceRoute([]);
      });
  }

  /**
   * Method to render trace route.
   *
   * @param {any} multipleDeviceResponse
   * @memberof Trace
   */

  renderTraceRoute(data) {
    try {
      const map = this.mapContainer.getMap();
      const tableData = [];
      this.polylineObj && this.polylineObj.setMap(null);
      this.setState({ markers: [] });
      const [startMarker] = data;
      const { latitude: sLat, longitude: sLng, recorded_at: sTimeStamp, ...sObj } = startMarker;
      const { latitude: eLat, longitude: eLng, recorded_at: eTimeStamp, ...eObj } = data[data.length - 1];
      /*this.setState({
        markers: [{
          ...this.state.deviceData,
          lat: sLat,
          lng: sLng,
          icon: "startflag.png"
        }, {
          ...this.state.deviceData,
          lat: eLat,
          lng: eLng,
          icon: "endflag.png"
        }]
      });*/
      let date = new Date(sTimeStamp).toLocaleDateString();
      let date1 = sTimeStamp;
      let tmpLatLng = {
        lat: sLat,
        lng: sLng
      };
      const polyMarkers = [];
      const parts = data.map((item, index) => {
        const { latitude: lat, longitude: lng, recorded_at: timeStamp } = item;
        let markerObj = {
          lat,
          lng,
          events: ["mouseover"]
        };
        if (date != new Date(timeStamp).toLocaleDateString()) {
          markerObj.icon = "calendar.png";
          markerObj.infoContent = `On Travel Date: ${new Date(timeStamp).toLocaleDateString()}`;
          date = new Date(timeStamp)
            .toLocaleDateString();
          date1 = timeStamp;
          // polyMarkers.push(markerObj);
        } else {
          let dateString = new Date(timeStamp);
          let dateString1 = new Date(date1);
          let minutes = (dateString.getTime() - dateString1
            .getTime())
            / (1000 * 60);
          let hours = (dateString.getTime() - dateString1
            .getTime())
            / (1000 * 60 * 60);
          let h11 = (dateString1.getHours() < 10 ? '0' : '') + dateString1.getHours();
          let m11 = (dateString1.getMinutes() < 10 ? '0' : '') + dateString1.getMinutes();
          let h21 = (dateString.getHours() < 10 ? '0' : '') + dateString.getHours();
          let m21 = (dateString.getMinutes() < 10 ? '0' : '') + dateString.getMinutes();
          if (Math.floor(hours) > 0) {
            markerObj.infoContent = `Stopped for <b>${Math.floor(hours)} hrs ${(Math.floor(minutes) - (Math
              .floor(hours) * 60))} minutes</b> (${h11}:${m11} - ${h21}:${m21})`;
            markerObj.icon = "stop.png";
            markerObj.stopFlag = true;
            // polyMarkers.push(markerObj);
            tableData.push({
              startTime: moment(dateString1).format("MM/DD/YYYY h:mm:ss A"),
              endTime: moment(dateString).format("MM/DD/YYYY h:mm:ss A"),
              startLocation: `${tmpLatLng.lat} - ${tmpLatLng.lng}`, //TODO: update with geo code
              endLocation: `${lat} - ${lng}`,
              startLatLng: { ...tmpLatLng },
              endLatLng: { lat, lng }
            });
          } else if (Math.floor(minutes) > 0) {
            markerObj.infoContent = `Stopped for <b>${Math.floor(minutes)} minutes</b> (${h11}:${m11} - ${h21}:${m21})`;
            markerObj.icon = "stop.png";
            markerObj.stopFlag = true;
            tableData.push({
              startTime: moment(dateString1).format("MM/DD/YYYY h:mm:ss A"),
              endTime: moment(dateString).format("MM/DD/YYYY h:mm:ss A"),
              startLocation: `${tmpLatLng.lat} - ${tmpLatLng.lng}`, //TODO: update with geo code
              endLocation: `${lat} - ${lng}`,
              startLatLng: { ...tmpLatLng },
              endLatLng: { lat, lng }
            });
            // polyMarkers.push(markerObj);
          }
          date1 = timeStamp;
          tmpLatLng = { lat, lng };
        }
        return {
          lat: parseFloat(lat),
          lng: parseFloat(lng)
        };
      });
      this.tempParts = parts;
      this.endLocation = {
        latlng: new google.maps.LatLng(parseFloat(eLat), parseFloat(eLng))
      };
      var lineSymbol = {
        path: google.maps.SymbolPath.CIRCLE,
        strokeColor: "#4a87c8",
        strokeOpacity: 0.4,
        strokeWeight: 2 ,
        fillColor: "#00b3fd",
        fillOpacity: 1,
        strokeOpacity: 1,
        scale: 4
      };
      this.polylineObj = new google.maps.Polyline({
        path: parts,
        geodesic: true,
        strokeOpacity: 0,
        icons: [{
          icon: lineSymbol,
          offset: '0',
          repeat: '15px'
        }]
      });
      this.polylineObj.setMap(map);
      this.poly2Obj = new google.maps.Polyline({
        path: [],
        strokeWeight: 0,
        icons: [{
          icon: lineSymbol,
          offset: '0',
          repeat: '20px'
        }]
      });
      polyMarkers.length > 0 && this.setState({
        markers: this.state.markers.concat(polyMarkers)
      });
      this.setState({
        tableData
      });
      data.length > 0 && this.showStepPolyLine(data);
    } catch (error) {
      console.error("Error in render trace route::", error);
    }
  }
  /**
   * Method to render directions flows.
   *
   * @param {any} responseData
   * @memberof Trace
   */
  showStepPolyLine(responseData) {
    const { latitude: sLat, longitude: sLng } = responseData[0];
    let startLatLng = new google.maps.LatLng(
      parseFloat(sLat),
      parseFloat(sLng));
    let directionMarkers = responseData.map((item, index) => {
      const { latitude: lat, longitude: lng, recorded_at: timeStamp } = item;
      if (index == 0) {
        return undefined;
      }
      let last = new google.maps.LatLng(
        parseFloat(lat),
        parseFloat(lng));
      let dir = ((Math.atan2(last.lng() - startLatLng.lng(), last
        .lat()
        - startLatLng.lat()) * 180) / Math.PI) + 360;
      let ico = ((dir - (dir % 3)) % 120);
      if (index % 15 == 0) {
        return {
          lat,
          lng,
          infoContent: `${new Date(timeStamp).toLocaleDateString()} ${new Date(timeStamp).toLocaleTimeString()}`,
          events: ["mouseover"],
          gIcon: new google.maps.MarkerImage(
            'http://maps.google.com/mapfiles/dir_'
            + ico + '.png',
            new google.maps.Size(24, 24),
            new google.maps.Point(0, 0),
            new google.maps.Point(12, 12))
        }
      }
      startLatLng = last;
    }).filter(Boolean);
    directionMarkers.length > 0 && this.setState({
      markers: this.state.markers.concat(directionMarkers)
    });
  }
  /**
   * method to start trace view
   *
   * @memberof Trace
   */
  initTrace() {
    try {
      traceService.getTraceVehicles()
        .then(({ data }) => {
          const deviceData  = {
            vehicles: data
          };
          if(this.state.currentVehicle){
            let vehicle = data.find(item=>item.vehicle_id === this.state.currentVehicle);
            if(vehicle){
              deviceData["selectedDate"] = new Date(vehicle["recorded_at"]);
            }
          }
          this.setState({ ...deviceData},()=>{
            if (this.state.currentVehicle) {
              this.getTraceHistory();
              this.getVehicleLatLng();
            }
          });
        }).catch(error => {
          console.error("Error in getting vehicles::", error);
        });
    } catch (error) {
      console.error("Error in creating trace::::", error);
    }
  }

  /**
   * Table Props
   *
   * @returns
   * @memberof Trace
   */
  getTableProps() {
    return {
      data: this.state.tableData,
      style:{
        height: "22vh"
      },
      columns: [{
        Header: "Start Time",
        accessor: "startTime"
      }, {
        Header: "Start Location",
        accessor: "startLocation",
        Cell: row => <a href={`${AppUtil.getMapCrossLink(row.original.startLatLng.lat,row.original.startLatLng.lng)}`} target="_blank">{row.original.startLocation}</a>
      }, {
        Header: "End Location",
        accessor: "endLocation",
        Cell: row => <a href={`${AppUtil.getMapCrossLink(row.original.endLatLng.lat,row.original.endLatLng.lng)}`} target="_blank">{row.original.endLocation}</a>
      }, {
        Header: "End Time",
        accessor: "endTime"
      }],
      getTrProps: (state, rowInfo, column) => {
        return {
          style: {
            background: rowInfo.original.colorRow ? "#b6dbec" : "white"
          }
        };
      },
      defaultSorted: [{
        id: "startTime",
        desc: false
      }]
    };
  }

  getGeoLocation() {
    try {
      const udpateData = [];
      let geocoder = new google.maps.Geocoder;
      this.state.tableData.forEach(item => {
        if (!item.startLocation) {
          geocoder.geocode({
            location: {
              lat: parseFloat(item.startLatLng.lat),
              lng: parseFloat(item.startLatLng.lng)
            }
          }, function (results, status) {
            if (status === 'OK') {
              const [address] = results;
              udpateData.push({
                ...item,
                startLocation: address.formatted_address
              });
              this.state.tableData.length == udpateData.length && this.setState({
                tableData: udpateData
              });
            }
          })
        }
      });
    } catch (error) {
      console.log("Error in getting geo location:::", error);
    }
  }


  /**
   * Method to toggle table and bottom bar view
   *
   * @memberof Trace
   */
  toggleBar() {
    const currentVehicle = this.state.vehicles.find(item => item.vehicle_id == this.state.currentVehicle);
    if (currentVehicle) {
      this.setState({
        showTable: !this.state.showTable
      });
    }
  }

  handleVehicleChange(event, index, value) {
    this.stopTrace();
    this.setState({
      currentVehicle: value,
      currentPlace: {},
      showTable: true,
      vehicleErrorMsg: ""
    }, () => {
      this.getVehicleLatLng();
      this.getTraceHistory(value);
    });
    this.tableData = [];
  }

  handleDateChange(event, date) {
    this.setState({
      selectedDate: date
    }, () => {
      this.getVehicleLatLng();
      this.getTraceHistory();
    });
  }

  handleStartTime(event, time) {
    this.setState({
      startTime: time
    });
  }

  handleEndTime(event, time) {
    this.setState({
      endTime: time
    });
  }

  /**
   * Method to get map config
   *
   * @returns
   * @memberof Trace
   */
  getMapConfig() {
    let config = {
      zoom: 15
    };
    if (Object.keys(this.state.markers).length) {
      const [startMarker] = this.state.markers;
      config = {
        ...config,
        center: {
          lat: parseFloat(startMarker.lat),
          lng: parseFloat(startMarker.lng)
        }
      };
    }
    return config;
  }

  playTrace() {
    if (this.state.isPlaying)
      return;
    this.setState({
      showFilter: false
    });
    // start animation first time.
    const tableData = this.state.tableData.map(item => ({ ...item, colorRow: false }));
    this.state.markers.length > 0 && this.setState({
      isPlaying: !this.state.isPlaying,
      isStop: false,
      isPaused: false,
      tableData
    }, () => {
      this.startAnimation();
    });
  }

  pauseTrace() {
    this.setState({
      isPaused: true
    });
  }

  resumeTrace() {
    this.setState({
      isPaused: false
    }, () => {
      this.animate(this.lastStep + this.step);
    });
  }


  stopTrace() {
    this.setState({
      isStop: !this.state.isStop,
      isPaused: false,
      isPlaying: false,
    }, () => {
      this.markerObj.setMap(null);
    });
  }

  toggleFilter() {
    if(this.state.currentVehicle){
      this.setState({
        showFilter: !this.state.showFilter
      });
    }else{
      this.setState({
        vehicleErrorMsg: "Select a Vehicle"
      });
    }
  }

  viewTrace() {
    this.setState({
      showFilter: false
    })
    this.getVehicleLatLng();
    this.getTraceHistory();
  }

  /**
   * Method to handle marker animations
   *
   * @memberof Trace
   */
  startAnimation() {
    const map = this.mapContainer.getMap();
    this.eol = this.polylineObj.Distance();
    map.setCenter(this.polylineObj.getPath().getAt(0));
    this.markerObj.setPosition(this.polylineObj.getPath().getAt(0));
    // this.markerObj.setIcon(AppUtil.getTraceVehicleIcon());
    this.markerObj.setIcon("resources/images/carStop.png");
    this.markerObj.setMap(map);
    let infoWindow = new google.maps.InfoWindow();
    infoWindow = this.markerObj.infoWindow;
    console.log("infowindow -- ",infoWindow);
    // this.markerObj.infoWindow.setContent(this.getMarkerInfoWindow(this.state.deviceData));

    this.poly2Obj = new google.maps.Polyline({
      path: [this.polylineObj.getPath().getAt(0)],
      strokeWeight: 0
    });
    this.animate(this.step);
  }

  getMarkerInfoWindow(item) {
    return `<div class="col col-md-12 marker-info-content">
      <div class="row">
        <div class="col col-md-6 label">Name :</div>
        <div class="col col-md-6">${item.vehicleNumber}</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Speed :</div>
        <div class="col col-md-6">${item.speed} km</div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Latitude :</div>
        <div class="col col-md-6">
          <a href=${AppUtil.getMapCrossLink(item.lat, item.lng)} target="_blank">${item.lat}</a>
        </div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Longitude :</div>
        <div class="col col-md-6">
          <a href=${AppUtil.getMapCrossLink(item.lat, item.lng)} target="_blank">${item.lng}</a>
        </div>
      </div>
      <div class="row">
        <div class="col col-md-6 label">Last Track Time :</div>
        <div class="col col-md-6">${item.lastTrackTime}</div>
      </div>
    </div>`;
  }

  animate(d) {
    const map = this.mapContainer.getMap();
    //TODO: handle pause and stop events
    if (this.state.isStop) {
      return;
    }
    if (this.state.isPaused) {
      this.lastStep = d;
      return;
    }

    if (d > this.eol) {
      map.panTo(this.endLocation.latlng);
      this.markerObj.setPosition(this.endLocation.latlng);
      this.setState({
        isPlaying: false
      });
      return;
    }
    let p = this.polylineObj.GetPointAtDistance(d);
    if (this.viewStep++ >= 300 / this.step) {
      map.panTo(p);
      this.viewStep = 0;
    }
    // map.panTo(p);
    let lastPosn = this.markerObj.getPosition();
    this.markerObj.setPosition(p);
    const updatedLat = `${lastPosn.lat()}`;
    const updatedLng = `${lastPosn.lng()}`;
    const currentMarkerPosition = this.state.markers.find(item => {
      return (item.stopFlag) && (updatedLat.indexOf(item.lat) >= 0 || updatedLng.indexOf(item.lng) >= 0);
    });
    if (currentMarkerPosition) {
      const tableRunData = this.state.tableData.find(item => {
        return item.endLatLng.lat == currentMarkerPosition.lat && item.endLatLng.lng == currentMarkerPosition.lng;
      });
      const tableData = JSON.parse(JSON.stringify(this.state.tableData)).map(item => {
        item.colorRow = item.endLatLng.lat == currentMarkerPosition.lat && item.endLatLng.lng == currentMarkerPosition.lng;
        return item;
      });
      this.setState({
        tableData,
        currentPlace: {
          lat: currentMarkerPosition.lat,
          lng: currentMarkerPosition.lng
        }
      });
    }
    let heading = google.maps.geometry.spherical.computeHeading(lastPosn, p);
    let icon = AppUtil.getTraceVehicleIcon();
    icon.rotation = heading;
    this.markerObj.setIcon("resources/images/carStop.png");
    this.updatePoly(d);
    this.timerHandle = setTimeout(() => this.animate(d + this.step), this.tick);
  }

  updatePoly(d) {
    // Spawn a new polyline every 20 vertices, because updating a 100-vertex poly is too slow
    if (this.poly2Obj.getPath().getLength() > 20) {
      this.poly2Obj = new google.maps.Polyline([this.polylineObj.getPath().getAt(this.lastVertex - 1)]);
      // map.addOverlay(poly2)
    }

    if (this.polylineObj.GetIndexAtDistance(d) < this.lastVertex + 2) {
      if (this.poly2Obj.getPath().getLength() > 1) {
        this.poly2Obj.getPath().removeAt(this.poly2Obj.getPath().getLength() - 1);
      }
      this.poly2Obj.getPath().insertAt(this.poly2Obj.getPath().getLength(), this.polylineObj.GetPointAtDistance(d));
    } else {
      this.poly2Obj.getPath().insertAt(this.poly2Obj.getPath().getLength(), this.endLocation.latlng);
    }
  }

  getMarkers() {
    return [];
    /*if (Object.keys(this.state.deviceData).length && this.state.markers.length) {
      let [startMarker, endMarker, ...markers] = this.state.markers;
      startMarker = {
        ...this.state.deviceData,
        ...startMarker,
      };
      endMarker = {
        ...this.state.deviceData,
        ...endMarker,
      };
      return [startMarker, endMarker, ...markers];
    } else {
      return this.state.markers;
    } */
  }

  getStatusDate() {
    const startTime = this.state.startTime ? `${moment(this.state.selectedDate).format("YYYY/MM/DD")} ${moment(this.state.startTime).format("HH:mm:ss")}` : moment(this.state.selectedDate).startOf('day').format("YYYY/MM/DD HH:mm:ss");
    const endTime = this.state.endTime ? `${moment(this.state.selectedDate).format("YYYY/MM/DD")} ${moment(this.state.endTime).format("HH:mm:ss")}` : moment(this.state.selectedDate).endOf('day').format("YYYY/MM/DD HH:mm:ss");
    return {
      startTime,
      endTime
    };
  }

  render() {
    const baseClass = [style.trace].join(" ");
    const mapContainer = ["map-container", classNames({ "toggle": this.state.showTable == false })].join(" ");
    const currentVehicle = this.state.vehicles.find(item => item.vehicle_id == this.state.currentVehicle);
    const time = this.getStatusDate();
    const currentFromDate = time.startTime;
    const currentToDate = time.endTime;
    let traceBarStyle={};
    if(this.state.vehicleErrorMsg){
      traceBarStyle = {height: "4rem"};
    }
    return (
      <div className={baseClass}>
        <div className="trace-bar" style={traceBarStyle}>
          {
            this.state.vehicles.length > 0 &&
            <Fragment>
              {/* <SelectField className="vehicle-group"
                floatingLabelFixed
                hintText="Select group"
                value={1}
                maxHeight={200}
                style={{ width: 150 }}
                autoWidth>
                <MenuItem value={1} primaryText="Default" />
              </SelectField> */}
              <SelectField hintText="Name"
                className="vehicle-list"
                floatingLabelFixed
                value={this.state.currentVehicle}
                maxHeight={200}
                style={{ width: AppUtil.dropdownWidth }}
                autoWidth
                errorText={this.state.vehicleErrorMsg}
                onChange={this.handleVehicleChange}>
                {
                  this.state.vehicles.map(item => (<MenuItem value={item.vehicle_id} key={item.vehicle_id} primaryText={item.vehicle_number} />))
                }
              </SelectField>
              {this.state.currentVehicle && <Fragment>
                {!this.state.isPlaying ?
                  <i className="fa fa-play-circle menu-icon" title="Play" onClick={this.playTrace} /> :
                  this.state.isPaused ?
                    <i className="fa menu-icon fa-play-circle" title="Resume" onClick={this.resumeTrace} /> :
                    <i className="fa menu-icon fa-pause-circle" title="Pause" onClick={this.pauseTrace} />
                }
                {this.state.isPlaying && <i className="fa fa-stop-circle menu-icon" title="Stop" onClick={this.stopTrace} />}
              </Fragment>}
              <i className={classNames("fa fa-filter menu-icon", {
                "selected": this.state.filterApplied == true
              })} onClick={this.toggleFilter} />
              {this.state.showFilter &&
                <div className="filter-infoContent">
                  <button type="button" className="close" aria-label="Close" onClick={this.toggleFilter}>
                    <span aria-hidden="true">&times;</span>
                  </button>
                <DatePicker hintText="Select a date"
                  ref={c => this.datePicker = c}
                  floatingLabelText="Date"
                  defaultDate={this.state.selectedDate}
                  onChange={this.handleDateChange}
                  fullWidth
                  mode="landscape" />
                <TimePicker floatingLabelText="Start time"
                  fullWidth
                  ref={c => this.startTime = c}
                  defaultTime={new Date(moment().startOf('day'))}
                  onChange={this.handleStartTime} />
                <TimePicker floatingLabelText="End time"
                  fullWidth
                  ref={c => this.endTime = c}
                  defaultTime={new Date(moment().endOf('day'))}
                  onChange={this.handleEndTime} />
                  <div className="button-panel">
                    <Button bsStyle="primary" onClick={this.playTrace}>Play</Button>
                    <Button onClick={this.viewTrace}>View</Button>
                  </div>
                </div>
              }
            </Fragment>
          }
        </div>
        <div className={mapContainer}>
          <MapContainer ref={c => this.mapContainer = c}
            makerDetails={this.getMarkers()}
            mapConfig={this.getMapConfig()}
          />
        </div>
        {this.state.showTable ?
          <div className="table-container">
            <i className="fa fa-arrow-down down-icon" onClick={this.toggleBar} >
            </i>
            {currentVehicle &&
              <span>History for <b>{currentVehicle.vehicle_number}</b> from {currentFromDate} to {currentToDate}</span>
            }
            <div className="table-holder">
              <Table {...this.getTableProps()} />
            </div>
          </div> :
          <div className="hitory-toggler" onClick={this.toggleBar}>
            <i className="fa fa-arrow-up up-icon" />
            {
              currentVehicle ?
                <span>History for <b>{currentVehicle.vehicle_number}</b> from {currentFromDate} to {currentToDate}
                  {Object.keys(this.state.currentPlace).length > 0 &&
                    <span className="last-position"> <strong>Last Position</strong> - {`${this.state.currentPlace.lat} - ${this.state.currentPlace.lng}`}</span>
                  }
                </span>

                :
                <span>-----</span>
            }
          </div>
        }
      </div>
    );
  }
}

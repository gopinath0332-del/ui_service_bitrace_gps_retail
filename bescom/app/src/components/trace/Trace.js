import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import queryString from "query-string";
import classNames from "classnames";
import { SelectField, MenuItem } from 'material-ui';

import style from "./trace.less";

import MapContainer from "../maps/MapContainer";
import Table from "../table/Table";

import * as trackService from "../../services/trackService";


@connect((store) => {
   return {
      ...store.app
   }
})
@autobind
export default class Trace extends Component {
   constructor(args) {
      super(args);
      const currentDevice = queryString.parse(this.props.location.search);
      this.state = {
         currentVehicle: Object.keys(currentDevice).length ? parseInt(currentDevice.id, 10) : null,
         showTable: false,
         vehicles: []
      };
   }

   componentWillMount() {
      this.initTrace();
   }

   initTrace() {
      try {
         trackService.getVehicles().then(({ data }) => {
            this.setState({ vehicles: data });
         }).catch(error => {
            console.error("Error in getting vehicles::", error);
         });
      } catch (error) {
         console.error("Error in creating trace::::", error);
      }
   }
   getTableProps() {
      return {
         data: [],
         columns: [{
            Header: "Start Time",
            accessor: "startTime"
         }, {
            Header: "Start Location",
            accessor: "startLocation"
         }, {
            Header: "End Location",
            accessor: "endLocation"
         }, {
            Header: "End Time",
            accessor: "endTime"
         }],
         defaultSorted: [{
            id: "startTime",
            desc: false
         }]
      };
   }
   toggleBar() {
      this.setState({
         showTable: !this.state.showTable
      });
   }

   handleVehicleChange(event, index, value) {
      this.setState({
         currentVehicle: value
      });
      this.props.history.push("/trace");
   }

   render() {
      const baseClass = [style.trace].join(" ");
      const mapContainer = ["map-container", classNames({ "toggle": this.state.showTable == false })].join(" ");
      return (
         <div className={baseClass}>
            <div className="trace-bar">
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
            <div className={mapContainer}>
               <MapContainer ref={c => this.mapContainer = c} />
            </div>
            {this.state.showTable ?
               <div className="table-container">
                  <i className="fa fa-arrow-down down-icon" onClick={this.toggleBar} />
                  <Table {...this.getTableProps()} />
               </div> :
               <div className="hitory-toggler" onClick={this.toggleBar}>
                  <i className="fa fa-arrow-up up-icon" />
                  -----
               </div>
            }
         </div>
      );
   }
}
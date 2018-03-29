import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import queryString from "query-string";
import classNames from "classnames";

import style from "./trace.less";

import MapContainer from "../maps/MapContainer";
import Table from "../table/Table";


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
         showTable: false
      };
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

   render() {
      const baseClass = [style.trace].join(" ");
      const mapContainer = ["map-container", classNames({ "toggle": this.state.showTable == false })].join(" ");
      return (
         <div className={baseClass}>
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
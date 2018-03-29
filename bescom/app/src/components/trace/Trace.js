import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import queryString from "query-string";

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
      };
   }
   getTableProps() {
      return {
         data: [],
         columns: [{
            Header: "Start Time",
            accessor: "startTime"
         },{
            Header: "Start Location",
            accessor: "startLocation"
         },{
            Header: "End Location",
            accessor: "endLocation"
         },{
            Header: "End Time",
            accessor: "endTime"
         }],
         defaultSorted: [{
            id: "startTime",
            desc: false
          }]
      };
   }
   render() {
      const baseClass = [style.trace];
      return (
         <div className={baseClass}>
            <div className="map-container">
               <MapContainer ref={c => this.mapContainer = c} />
            </div>
            <div className="table-container">
               <Table {...this.getTableProps()} />
            </div>
         </div>
      );
   }
}
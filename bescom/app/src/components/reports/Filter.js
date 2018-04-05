import React, { Component } from "react";
import { autobind } from 'core-decorators';


/**
 * Reports filter bar
 * 
 * @export
 * @class Filter
 * @extends {Component}
 */
@autobind
export default class Filter extends Component {
   render() {
      return (<div className="filter-bar"> Filter</div>)
   }
}
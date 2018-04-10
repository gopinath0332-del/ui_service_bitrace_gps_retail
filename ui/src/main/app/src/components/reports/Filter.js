import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { SelectField, MenuItem, DatePicker, TimePicker, Popover, Menu } from 'material-ui';
import moment from "moment";
import InputMoment from "input-moment";


import * as trackService from "../../services/trackService";

/**
 * Reports filter bar
 * 
 * @export
 * @class Filter
 * @extends {Component}
 */
@autobind
export default class Filter extends Component {
   constructor(args) {
      super(args);
      this.state = {
         filter: 0,
         openStart: false,
         openEnd: false,
         vehicles: [],
         startDate: moment().startOf("day"),
         endDate: moment().startOf("day"),
         selectedVechicle: null
      };
   }
   componentDidMount() {
      trackService.getVehicles().then(({ data }) => {
         this.setState({
            vehicles: data
         });
      }).catch(error => {
         console.error("Error in getting vehicle list:::", error);
      })
   }
   handleTimeChange(event, index, value) {
      this.setState({
         filter: value
      });
   }

   onCalenderClick() {
      this.setState({
         openStart: true
      });
   }

   onEndCalenderClick() {
      this.setState({
         openEnd: true
      });
   }

   handleRequestClose() {
      this.setState({
         openStart: false,
      });
   }

   handleEndRequestClose() {
      this.setState({
         openEnd: false,
      });
   }

   handleVehicleChange(evt, index, value) {
      this.setState({
         selectedVechicle: value
      });
      this.props.handleVehicleChange(value);
   }

   render() {
      return (<div className="filter-bar">
         <div className="filter-item">
            <label>Vehicles: </label>
            <SelectField hintText="Select a vehicle"
               className="vehicle-list"
               floatingLabelFixed
               value={this.state.selectedVechicle}
               maxHeight={200}
               style={{ width: 150 }}
               autoWidth
               onChange={this.handleVehicleChange}>
               {
                  this.state.vehicles.map(item => (<MenuItem value={item.vehicle_id} key={item.vehicle_id} primaryText={item.vehicle_number} />))
               }
            </SelectField>
         </div>
         <div className="filter-item">
            <label>Filter:</label>
            <SelectField className="filter-time"
               value={this.state.filter}
               style={{ width: 150 }}
               onChange={this.handleTimeChange}>
               <MenuItem value={0} primaryText="1 Week" />
               <MenuItem value={1} primaryText="3 Weeks" />
               <MenuItem value={2} primaryText="1 Month" />
               <MenuItem value={3} primaryText="3 Months" />
               <MenuItem value={4} primaryText="Custom" />
            </SelectField>
         </div>{
            this.state.filter == 4 && <Fragment> <div className="filter-item">
               <label >Start date: </label>
               <div className="text-anchor" ref={c => this.startAnchorEl = c}> 123213 <i className="fa fa-calendar filter-options" onClick={this.onCalenderClick} /></div>
            </div>
               <div className="filter-item">
                  <label >End date: </label>
                  <div className="text-anchor" ref={c => this.endAnchorEl = c}> end - 123 <i className="fa fa-calendar filter-options" onClick={this.onEndCalenderClick} /></div>
               </div>
            </Fragment>
         }
         <Popover open={this.state.openStart}
            anchorEl={this.startAnchorEl}
            anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
            targetOrigin={{ horizontal: 'left', vertical: 'top' }}
            onRequestClose={this.handleRequestClose}>
            Popvercontent - start date
         </Popover>
         <Popover open={this.state.openEnd}
            anchorEl={this.endAnchorEl}
            anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
            targetOrigin={{ horizontal: 'left', vertical: 'top' }}
            onRequestClose={this.handleEndRequestClose}>
            Popvercontent - End date
         </Popover>

      </div>)
   }
}

/* 
{
   this.state.filter == 3 && <i class="fa fa-calendar filter-options" onClick={this.onCalenderClick} />
}
<Popover
   open={this.state.open}
   anchorEl={this.state.anchorEl}
   anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
   targetOrigin={{ horizontal: 'left', vertical: 'top' }}
   onRequestClose={this.handleRequestClose}>
   <DatePicker hintText="Landscape Dialog" mode="landscape" />
   <DatePicker hintText="Landscape Dialog" mode="landscape" />
</Popover> */
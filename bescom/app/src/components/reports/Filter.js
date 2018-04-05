import React, { Component } from "react";
import { autobind } from 'core-decorators';


import { SelectField, MenuItem, DatePicker, TimePicker, Popover, Menu } from 'material-ui';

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
         open: false
      };
   }
   handleTimeChange(event, index, value) {
      this.setState({
         filter: value
      });
   }

   onCalenderClick(evt) {
      this.setState({
         anchorEl: evt.currentTarget,
         open: true
      });
   }

   handleRequestClose() {
      this.setState({
         open: false,
      });
   }

   render() {
      return (<div className="filter-bar">
         <label>Vehicles: </label>
         <SelectField hintText="Select a vehicle"
            className="vehicle-list"
            floatingLabelFixed
            value={this.props.selectedVehicle}
            maxHeight={200}
            autoWidth
            onChange={this.props.handleVehicleChange}>
            {
               this.props.vehicleList.map(item => (<MenuItem value={item.id} key={item.id} primaryText={item.vehicleNumber} />))
            }
         </SelectField>
         <label>Filter:</label>
         <SelectField className="filter-time"
            value={this.state.filter}
            style={{ width: 150 }}
            onChange={this.handleTimeChange}>
            <MenuItem value={0} primaryText="Weekly" />
            <MenuItem value={1} primaryText="Monthly" />
            <MenuItem value={2} primaryText="Quarterly" />
            <MenuItem value={3} primaryText="Custom" />
         </SelectField>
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
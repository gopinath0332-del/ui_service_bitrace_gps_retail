import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { CircularProgress, SelectField, MenuItem, Popover } from 'material-ui';
import moment from "moment";

import * as trackService from "../../services/trackService";
import AppUtil from "../../util/appUtil";

import InputMoment from "../datePicker/input-moment";


/**
 * Reports filter bar
 * 
 * @export
 * @class Filter
 * @extends {Component}
 */
@autobind
export default class Filter extends Component {
  defaultStartDate = moment(moment().startOf("day"));
  defaultEndDate = moment(moment().endOf("day"));
  constructor(args) {
    super(args);
    this.state = {
      filter: 4,
      openStart: false,
      openEnd: false,
      vehicles: [],
      startDate: null,
      endDate: null,
      selectedVechicle: null,
      vehicleErrorMsg: ""
    };
  }
  componentDidMount() {
    trackService.getVehicles().then(({ data }) => {
      this.setState({
        vehicles: data
      });
      this.props.updateVehicleList(data);
    }).catch(error => {
      console.error("Error in getting vehicle list:::", error);
    })
  }
  handleTimeChange(event, index, value) {
    if (!this.state.selectedVechicle) {
      this.setState({
        vehicleErrorMsg: "Select a vehicle"
      });
      return;
    }
    this.setState({
      filter: value,
      customError: null
    });
    let { startDate, endDate } = this.getCalenderDate();
    switch (value) {
      case 0:
        startDate = moment().subtract(8, "days");
        endDate = moment().subtract(1, "days");
        break;
      case 1:
        startDate = moment().subtract(22, "days");
        endDate = moment().subtract(1, "days");
        break;
      case 2:
        startDate = moment().subtract(31, "days");
        endDate = moment().subtract(1, "days");
        break;
      case 3:
        startDate = moment().subtract(61, "days");
        endDate = moment().subtract(1, "days");
        break;
      case 5:
        startDate = endDate = moment();
        break;
    }
    startDate = startDate.startOf("day").format("YYYY-MM-DD HH:mm:ss");
    endDate = endDate.endOf("day").format("YYYY-MM-DD HH:mm:ss");
    this.props.handleFilterChange({ startDate, endDate });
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
      selectedVechicle: value,
      vehicleErrorMsg: ""
    });
    this.props.handleVehicleChange(value);
  }

  handleDateChange(type, m) {
    const { startDate, endDate } = this.getCalenderDate();
    if (type == "start") {
      if (m.isAfter(endDate)) {
        this.setState({
          customError: "Invalid Date. Start date is after End date"
        });
        return;
      }
      this.setState({
        startDate: m,
        customError: null
      });
    } else {
      if (m.isBefore(startDate)) {
        this.setState({
          customError: "Invalid Date. End date is before Start date"
        });
        return;
      }
      this.setState({
        endDate: m,
        customError: null
      });
    }
  }
  getCalenderDate() {
    return {
      startDate: this.state.startDate ? this.state.startDate : this.defaultStartDate,
      endDate: this.state.endDate ? this.state.endDate : this.defaultEndDate
    };
  }

  onApply() {
    if (!this.state.selectedVechicle) {
      this.setState({
        vehicleErrorMsg: "Select a vehicle"
      });
      return;
    }
    this.setState({
      vehicleErrorMsg: ""
    });
    if (!this.state.customError) {
      let { startDate, endDate } = this.getCalenderDate();
      startDate = startDate.format("YYYY-MM-DD HH:mm:ss");
      endDate = endDate.format("YYYY-MM-DD HH:mm:ss");
      this.props.handleFilterChange({ startDate, endDate });
    }
  }

  render() {
    const { startDate, endDate } = this.getCalenderDate();
    return (<div className="filter-bar">
      <div className="filter-item">
        <label>Vehicles: </label>
        <SelectField hintText="Select a vehicle"
          className="vehicle-list"
          floatingLabelFixed
          value={this.state.selectedVechicle}
          maxHeight={200}
          style={{ width: AppUtil.dropdownWidth }}
          autoWidth
          errorText={this.state.vehicleErrorMsg}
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
          style={{ width: 210 }}
          onChange={this.handleTimeChange}>
          <MenuItem value={5} primaryText="Today" />
          <MenuItem value={0} primaryText="1 Week" />
          <MenuItem value={1} primaryText="3 Weeks" />
          <MenuItem value={2} primaryText="1 Month" />
          <MenuItem value={3} primaryText="3 Months" />
          <MenuItem value={4} primaryText="Select Custome Date" />
        </SelectField>
      </div>
      {this.props.showLoader && <div className="filter-item">
        <CircularProgress size={30}
          style={{ top: 5 }} />
      </div>}
      {this.state.filter == 4 && <Fragment>
        <span className="divider" />
        <div className="filter-item">
          <label >Start date: </label>
          <div className="text-anchor" ref={c => this.startAnchorEl = c}> {moment(startDate).format("YYYY/MM/DD HH:mm:ss")} <i className="fa fa-calendar filter-options" onClick={this.onCalenderClick} /></div>
        </div>
        <div className="filter-item">
          <label >End date: </label>
          <div className="text-anchor" ref={c => this.endAnchorEl = c}> {moment(endDate).format("YYYY/MM/DD HH:mm:ss A")} <i className="fa fa-calendar filter-options" onClick={this.onEndCalenderClick} /></div>
        </div>
        <div className="filter-item apply-btn">
          <button className="btn btn-primary"
            onClick={this.onApply}>Apply</button>
        </div>
        {
          this.state.customError && <div className="custom-report-error">{this.state.customError}</div>
        }
      </Fragment>
      }
      <Popover open={this.state.openStart}
        anchorEl={this.startAnchorEl}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        targetOrigin={{ horizontal: 'left', vertical: 'top' }}
        onRequestClose={this.handleRequestClose}>
        <InputMoment moment={startDate}
          onChange={this.handleDateChange.bind(this, "start")} />
      </Popover>
      <Popover open={this.state.openEnd}
        anchorEl={this.endAnchorEl}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        targetOrigin={{ horizontal: 'left', vertical: 'top' }}
        onRequestClose={this.handleEndRequestClose}>
        <InputMoment moment={endDate}
          onChange={this.handleDateChange.bind(this, "end")} />
      </Popover>

    </div>)
  }
}

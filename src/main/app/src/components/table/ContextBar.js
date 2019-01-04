import React, { Component } from "react";
import { autobind } from 'core-decorators';
import classnames from "classnames";
import moment from "moment";
import InputMoment from "../datePicker/input-moment";
import {CircularProgress, Popover} from "material-ui";

@autobind
class ContextBar extends Component {
  constructor(args) {
    super(args);
    this.state = {
      filterSelected: false,
      selectedDate: moment(moment().startOf("day")),
      openDate: false,
    };
  }
  filterClick() {
    this.setState({
      filterSelected: !this.state.filterSelected
    });
    this.props.onFilterClick && this.props.onFilterClick();
  }

  onExportClick() {
    this.props.onExport && this.props.onExport();
  }
  handleDateChange(m){
    this.setState({
      selectedDate: m
    });
    this.props.onDateChange && this.props.onDateChange(m);
  }
  handleRequestClose(){
    this.setState({
      openDate: false
    });
  }
  toggleCalender(){
    this.setState({
      openDate: !this.state.openDate
    });
  }


  render() {
    return (
      <div className="table-context-bar">
        <span className="count-label" >Total: {this.props.count}</span>
        <div className="bar-right">
          {
            this.props.showDate &&
            <span className="date-picker">
            <label> Date: </label>
            <span className="text-anchor" ref={c => this.dateAnchorEl = c} onClick={this.toggleCalender}>
              {
                moment(this.state.selectedDate).format("YYYY/MM/DD")
              }
              <i className="fa fa-calendar date-options"/>
            </span>
          </span>
          }
          {
            this.props.export &&
            <i>
              {this.props.exportLoader ?
                <i className="fa fa-spinner fa-spin table-export"
                /> :
                <i className="fa fa-upload table-export"
                  onClick={this.onExportClick}
                />}
            </i>
          }
          {this.props.filterable &&
            <i className={classnames("fa fa-filter table-filter", {
              "selected": this.state.filterSelected === true
            })}
              onClick={this.filterClick}
            />
          }
          {
            this.props.showLoader && <CircularProgress size={15}
                                                       style={{ top: 5 }} />
          }
        </div>
        <Popover open={this.state.openDate}
                 anchorEl={this.dateAnchorEl}
                 anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
                 targetOrigin={{ horizontal: 'left', vertical: 'top' }}
                 onRequestClose={this.handleRequestClose}>
          <InputMoment moment={this.state.selectedDate}
                       showTime={false}
                       onChange={this.handleDateChange} />
        </Popover>
      </div>
    )
  }
}

ContextBar.defaultProps = {
  showDate: false,
  showLoader: false
}

export default ContextBar;

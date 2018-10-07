import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import { Checkbox, TextField, Dialog } from 'material-ui';

import style from "./notification.less";

import * as actions from "../../actions/actions";

import AppUtil from "../../util/appUtil";
import * as appService from "../../services/appService";

@connect((store) => {
  return {
    ...store.notification
  };
})
@autobind
export default class Notification extends Component {
  constructor(args) {
    super(args);
    this.state = {
      smsChecked: false,
      emailChecked: false,
      sms1: null,
      sms2: null,
      email: null,
      emailError: "",
      sms1Error: "",
      sms2Error: "",
      reports: this.props.wreport || false
    };
  }
  componentWillReceiveProps(nextProps) {
    const { sms1, sms2, email, enableEmail, enableSms, wreport } = nextProps;
    this.setState({
      sms1,
      sms2,
      email,
      smsChecked: enableSms,
      emailChecked: enableEmail,
      reports: wreport
    });
  }
  componentDidCatch(error) {
    console.log("Error in Notification component", error)
  }

  onEmailCheck() {
    this.setState({
      emailChecked: !this.state.emailChecked
    });
  }
  onSmsCheck() {
    this.setState({
      smsChecked: !this.state.smsChecked
    });
  }

  onSmsChange(num, evt, smsNum) {
    let val = {};
    if (num == 1) {
      val["sms1"] = smsNum;
      val["sms1Error"] = "";
    } else if (num == 2) {
      val["sms2"] = smsNum;
      val["sms2Error"] = "";
    }
    this.setState(val);
  }

  onEmailChange(evt, value) {
    this.setState({
      email: value,
      emailError: ""
    });
  }

  onReportsCheck(evt,value){
    this.setState({
      reports: value
    });
  }

  getDialogActions() {
    return [
      <button className="btn btn-link" onClick={this.handleClose}>Cancel</button>,
      <button className="btn btn-primary" onClick={this.saveSettings}>Save</button>
    ];
  }

  handleClose() {
    this.setState({
      emailError: "",
      sms1Error: "",
      sms2Error: ""
    }, () => {
      this.props.handleClose();
    });
  }
  saveSettings() {
    let isValid = false;
    const validationErrors = {};
    if (this.state.emailChecked) {
      const emailRegx = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
      if (!this.state.email) {
        validationErrors["emailError"] = "Enter email id.";
      } else if (emailRegx.test(this.state.email) == false)
        validationErrors["emailError"] = "Invalid Email id";
    }
    if (this.state.smsChecked) {
      //validate sms1
      if (!this.state.sms1) {
        validationErrors["sms1Error"] = "Enter phone number";
      } else if (this.state.sms1.length > 10 || this.state.sms1.length < 10) {
        validationErrors["sms1Error"] = "Invalid phone number";
      }

      if (this.state.sms2 && (this.state.sms2.length > 10 || this.state.sms2.length < 10)) {
        validationErrors["sms2Error"] = "Invalid phone number";
      }
    }
    this.setState(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      this.props.dispatch(actions.setNotifications({
        sms1: this.state.sms1,
        sms2: this.state.sms2,
        email: this.state.email
      }));
      const payload = {
        "isactive": true,
        "sms": this.state.smsChecked,
        "email": this.state.emailChecked,
        "emailAddress": this.state.email,
        "smsno1": this.state.sms1,
        "smsno2": this.state.sms2,
        "wreport": this.state.reports,
        "user_id": AppUtil.getUserId()
      };
      appService.updateNotification(payload);
      this.props.handleClose();
    }
  }

  render() {

    return (
      <Dialog
        className={style.notifications}
        title="Notification Settings"
        modal={false}
        actions={this.getDialogActions()}
        open={this.props.showNotification}
        onRequestClose={this.handleClose}>
        <div className="notification-settings col col-md-12">
          <div className="row">
            <Checkbox label="SMS"
              checked={this.state.smsChecked}
              onCheck={this.onSmsCheck} />
            <div className="field-container">
              <TextField floatingLabelText="SMS No 1"
                className="sms-fields"
                disabled={!this.state.smsChecked}
                value={this.state.sms1}
                errorText={this.state.sms1Error}
                onChange={this.onSmsChange.bind(this, 1)} />
              <TextField floatingLabelText="SMS No 2"
                className="sms-fields"
                value={this.state.sms2}
                disabled={!this.state.smsChecked}
                errorText={this.state.sms2Error}
                onChange={this.onSmsChange.bind(this, 2)} />
            </div>
          </div>
          <div className="row">
            <Checkbox label="Email"
              onCheck={this.onEmailCheck}
              checked={this.state.emailChecked} />
            <TextField floatingLabelText="Email"
              disabled={!this.state.emailChecked}
              errorText={this.state.emailError}
              value={this.state.email}
              onChange={this.onEmailChange} />
          </div>
          <div className="row weekly-report">
            <Checkbox label="Send Weekly Report"
              onCheck={this.onReportsCheck}
              checked={this.state.reports} />
          </div>
        </div>
      </Dialog>
    )
  }
}

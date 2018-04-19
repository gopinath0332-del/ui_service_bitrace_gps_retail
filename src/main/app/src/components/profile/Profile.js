import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { Alert } from "react-bootstrap";
import { Checkbox, TextField, Dialog } from 'material-ui';


import AppUtil from "../../util/appUtil";
import * as appService from "../../services/appService";

import style from "./profile.less";

/**
 * Class file to update Profile information
 *
 * @export
 * @class Profile
 * @extends {Component}
 */
@autobind
export default class Profile extends Component {
  constructor(args) {
    super(args);
    this.state = {
      currentPass: "",
      newPass: "",
      retypePass: "",
      currentPassError: "",
      newPassError: "",
      retypePassError: "",
      status: "success",
      statusMsg: ""
    };
  }

  handleClose() {
    this.setState({
      currentPass: "",
      newPass: "",
      retypePass: "",
      currentPassError: "",
      newPassError: "",
      retypePassError: "",
      status: "success",
      statusMsg: ""
    }, () => {
      this.props.handleClose && this.props.handleClose();
    });
  }

  validateFields() {
    let errors = {};
    const validationError = "Field is required";
    try {
      // validate old password
      if (!this.state.currentPass) {
        errors["currentPassError"] = validationError;
      } else if (this.state.currentPass.length < 5 || this.state.currentPass.length > 30) {
        errors["currentPassError"] = "Password length should be 5 - 30 characters";
      }

      // validate new password
      if (!this.state.newPass) {
        errors["newPassError"] = validationError;
      } else if (this.state.newPass.length < 5 || this.state.newPass.length > 30) {
        errors["newPassError"] = "Password length should be 5 - 30 characters";
      }
      // validate re-type password
      if (!this.state.retypePass) {
        errors["retypePassError"] = validationError;
      } else if (this.state.retypePass.length < 5 || this.state.retypePass.length > 30) {
        errors["retypePassError"] = "Password length should be 5 - 30 characters";
      } else if (this.state.newPass != this.state.retypePass) {
        this.setState({ retypePassError: "Password do not match" });
        errors["retypePassError"] = "Password do not match";
      }
    } catch (error) {
      console.log("Error in validating fields ", error);
    }
    return errors;
  }

  saveProfile() {
    const validation = this.validateFields();
    if (Object.keys(validation).length) {
      this.setState(validation);
      return;
    }
    appService.updateProfile({
      user_name: AppUtil.getUsername(),
      password: this.state.retypePass,
      opassword: this.state.currentPass
    }).then(response => {
      this.setState({
        status: "success",
        statusMsg: "Password updated successfully"
      }, () => {
        setTimeout(() => {
          this.handleClose();
        }, 1000);
      });
    }).catch(error => {
      this.setState({
        status: "warning",
        statusMsg: "Failed to update password"
      });
    });
  }


  onPassChange(field, evt, value) {
    this.state.statusMsg && this.setState({
      statusMsg: ""
    });
    switch (field) {
      case "old":
        this.setState({
          currentPass: value,
          currentPassError: ""
        });
        break;
      case "new":
        this.setState({
          newPass: value,
          newPassError: ""
        });
        break;
      case "retype":
        this.setState({
          retypePass: value,
          retypePassError: ""
        });
        break;
    }
  }


  getDialogActions() {
    return [
      <button className="btn btn-link" onClick={this.handleClose}>Cancel</button>,
      <button className="btn btn-primary" onClick={this.saveProfile}>Save</button>
    ];
  }
  render() {
    return (
      <Dialog
        className={style.profile}
        title="Update Profile"
        modal={false}
        actions={this.getDialogActions()}
        open={this.props.showProfile}
        onRequestClose={this.handleClose}>
        <div className="profile-settings col col-md-12">
          <div className="row">
            <div className="col col-md-6">
              <TextField floatingLabelText="Username"
                inputprops={{ readOnly: true }}
                value={AppUtil.getUsername()} />
            </div>
            <div className="col col-md-6">
              <TextField floatingLabelText="Old Password"
                type="password"
                value={this.state.currentPass}
                errorText={this.state.currentPassError}
                onChange={this.onPassChange.bind(this, "old")} />
            </div>
          </div>
          <div className="row">
            <div className="col col-md-6">
              <TextField floatingLabelText="New Password"
                type="password"
                value={this.state.newPass}
                errorText={this.state.newPassError}
                onChange={this.onPassChange.bind(this, "new")} />
            </div>
            <div className="col col-md-6">
              <TextField floatingLabelText="Re-type Password"
                type="password"
                value={this.state.retypePass}
                errorText={this.state.retypePassError}
                onChange={this.onPassChange.bind(this, "retype")} />
            </div>
          </div>
          {
            this.state.statusMsg && <Alert bsStyle={this.state.status}>{this.state.statusMsg}</Alert>
          }
        </div>
      </Dialog>
    );
  }
}


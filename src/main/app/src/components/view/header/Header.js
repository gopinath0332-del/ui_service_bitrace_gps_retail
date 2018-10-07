import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import {
  NavbarToggler,
  NavbarBrand,
  DropdownMenu,
  DropdownItem
} from 'reactstrap';
import { IconMenu, MenuItem, Dialog } from "material-ui";
import util from "../../../util/appUtil";
import styles from "./header.less";

import Notification from "../../notification/Notification";
import Profile from "../../profile/Profile";

import * as appService from "../../../services/appService";
import * as actions from "../../../actions/actions";

/**
 * App header class
 *
 * @class Header
 * @extends {Component}
 */
@connect((store) => {
  return {
    ...store
  };
})
@autobind
class Header extends Component {

  constructor(args) {
    super(args);
    this.state = {
      isOpen: false,
      showNotification: false,
      showProfile: false,
    };
  }
  componentDidMount() {
    appService.getNotification().then(({ data }) => {
      this.props.dispatch(actions.setNotifications({
        sms1: data.smsno1,
        sms2: data.smsno2,
        email: data.emailAddress,
        enableEmail: data.email,
        enableSms: data.sms,
        wreport:data.wreport
      }));
    }).catch(err => {
      this.props.dispatch(actions.setNotifications({
        sms1: "",
        sms2: "",
        email: "",
        enableEmail: false,
        enableSms: false,
        wreport: false
      }));
    })
  }

  sidebarToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-hidden');
  }

  sidebarMinimize(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-minimized');
  }

  mobileSidebarToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-mobile-show');
  }

  asideToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('aside-menu-hidden');
    this.setState({
      isOpen: !this.state.isOpen
    });
  }

  logout() {
    this.setState({
      isOpen: false
    });
    appService.logout();
    util.clearUsername();
    window.location.reload();
  }
  showNotificationSettings() {
    this.setState({
      showNotification: true
    });
  }
  showProfileSettings() {
    this.setState({
      showProfile: true
    });
  }
  handleClose() {
    this.setState({
      showNotification: false,
      showProfile: false
    });
  }
  saveSettings() {

  }

  getDialogActions() {
    return [
      <button className="btn btn-link" onClick={this.handleClose}>Cancel</button>,
      <button className="btn btn-primary" onClick={this.saveSettings}>Save</button>
    ];
  }

  render() {
    const baseClass = ["app-header", "navbar", styles.header].join(" ");
    return (
      <header className={baseClass}>
        <NavbarToggler className="d-lg-none" onClick={this.mobileSidebarToggle}>
          <span className="fa fa-bars menu-bars" />
        </NavbarToggler>
        <NavbarBrand href="./" />
        <NavbarToggler className="d-md-down-none" onClick={this.sidebarToggle}>
          <span className="fa fa-bars menu-bars" />
        </NavbarToggler>
        <h4 className="app-title mr-auto">Vehicle Monitoring System</h4>
        <i className="fa fa-bell app-alarm" />
        <label className="app-user-name"> {util.getUsername()}</label>
        <IconMenu iconButtonElement={<i className="fa fa-user settings" />}>
          <MenuItem primaryText="Notification Settings"
            className="app-info"
            leftIcon={<i className="fa fa-info" />}
            onClick={this.showNotificationSettings} />
          <MenuItem primaryText="Update Profile"
            className="app-info"
            leftIcon={<i className="fa fa-user" />}
            onClick={this.showProfileSettings} />
          <MenuItem className="log-out" primaryText="Logout" onClick={this.logout} leftIcon={<i className="fa fa-lock" />} />
        </IconMenu>
        <span className="powered-by">Powered by Bitrace Technologies</span>
        <Notification showNotification={this.state.showNotification}
          handleClose={this.handleClose} />
        <Profile showProfile={this.state.showProfile}
          handleClose={this.handleClose} />
      </header>
    );
  }
}

export default withRouter(Header);

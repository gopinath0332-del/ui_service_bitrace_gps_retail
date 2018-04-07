import React, { Component, Fragment } from "react";
import { TextField } from "material-ui";
import { Alert } from "react-bootstrap";
import { validationError } from "../../util/messages";
import { autobind } from 'core-decorators';
import { sendOtp, changePassword } from "../../services/loginService";

@autobind
export default class ForgetPassword extends Component {
  constructor(args) {
    super(args);
    this.state = {
      name: "",
      nameValidation: "",
      otpValidation: "",
      view: "otp",
      status: "",
      statusMsg: ""
    };
  }

  setUsername(evt, name) {
    this.setState({
      name,
      nameValidation: name ? "" : validationError,
      status: "",
      statusMsg: ""
    });
  }

  setOtp(evt, val) {
    this.setState({
      otp: val,
      otpValidation: val ? "" : validationError
    });
  }

  setPassword(evt, val) {
    this.setState({
      password: val,
      passValidation: val ? "" : validationError
    });
  }

  confirmPassword(evt, val) {
    this.setState({
      cpassword: val,
      cpassValidation: val ? this.state.password.indexOf(val) < 0 ? "password mismatching." : "" : validationError
    });

  }

  validateForm(optional = false) {
    let status = true;
    const specialChars = /^[A-Za-z\d\s]+$/;
    // validate username
    if (!this.state.name) {
      this.setState({ nameValidation: validationError });
      status = false;
    } else if (this.state.name.length < 3 || this.state.name.length > 40) {
      this.setState({ nameValidation: "Username length should be 3 - 40 characters" });
      status = false;
    } else if (!specialChars.test(this.state.username)) {
      this.setState({ nameValidation: "Special characters not allowed in Username" });
      status = false;
    }
    if (optional) {
      // validate otp
      if (!this.state.otp) {
        this.setState({ otpValidation: validationError })
        status = false;
      }
      //vaidate password
      if (!this.state.password) {
        status = false;
        this.setState({ passValidation: validationError });
      } else if (this.state.password.length < 5 || this.state.password.length > 30) {
        status = false;
        this.setState({ passValidation: "Password length should be 5 - 30 characters" });
      }
      // validate confirm password
      if (!this.state.cpassword) {
        this.setState({ cpassValidation: validationError });
      }
    }
    return status;
  }

  sendOtp() {
    if (!this.validateForm()) {
      return;
    }
    loginService.setOtp(this.state.name).then(({ data }) => {
      if (data) {
        this.setState({
          status: "",
          statusMsg: "",
          view: "full-otp"
        });
      } else {
        this.setState({
          status: "warning",
          statusMsg: "Invalid Username."
        })
      }
    }).catch(error => {
      console.error("Error in getting otp", error);
    })
  }

  save() {
    if (this.validateForm(true)) {
      changePassword({
        username: this.state.name,
        password: this.state.cpassword,
        otp: this.state.otp
      }).then(({ data }) => {
        if (data) {
          // TODO: redirect to home page.
          this.setState({
            status: "success",
            statusMsg: "Password Reset Success!"
          });
        } else {
          this.setState({
            status: "warning",
            statusMsg: "Failed to reset password"
          });
        }
      }).catch(error => {
        console.error("error in changing password::", error);
      })
    }
  }

  render() {
    const style = {
      otpBtn: {
        textAlign: "center"
      },
      backLogin: {
        textAlign: "right"
      },
      bckBtn: {
        fontSize: "12px",
        paddingTop: "1rem"
      },
      saveBtn: {
        textAlign: "center"
      }
    };
    return (
      <div className="forget-password">
        <h5>Reset Password</h5>
        {/*TODO: auto dismiss alert*/}
        {this.state.status && <Alert bsStyle={this.state.status}>{this.state.statusMsg}</Alert>}
        <TextField
          floatingLabelText="Username"
          fullWidth
          onChange={this.setUsername}
          errorText={this.state.nameValidation}
        />
        {
          this.state.view !== "otp" &&
          <Fragment>
            <TextField
              floatingLabelText="OTP"
              fullWidth
              onChange={this.setOtp}
              errorText={this.state.otpValidation}
            />
            <TextField
              floatingLabelText="New Password"
              fullWidth
              onChange={this.setPassword}
              type="password"
              errorText={this.state.passValidation}
            />
            <TextField
              floatingLabelText="Confirm Password"
              fullWidth
              onChange={this.confirmPassword}
              type="password"
              errorText={this.state.cpassValidation}
            />
          </Fragment>
        }
        <div className="reset-button">
          {
            this.state.view === "otp" ?
              <Fragment>
                <div style={style.otpBtn}>
                  <button className="btn btn-primary" onClick={this.sendOtp}>Send OTP</button>
                </div>
                <div style={style.backLogin}>
                  < button style={style.bckBtn} className="btn btn-link" onClick={t => this.props.backToLogin()}>
                    <i className="fa fa-unlock-alt" /> Back To Login
                  </button>
                </div>
              </Fragment>
              :
              <div style={style.saveBtn}>
                <button className="btn btn-primary" onClick={this.save}>Save</button>
              </div>
          }
        </div>
      </div>
    );
  }
}

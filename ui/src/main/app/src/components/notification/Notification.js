import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { Checkbox } from 'material-ui';

@autobind
export default class Notification extends Component {
   constructor(args) {
      super(args);
      this.state = {
         smsChecked: false,
         emailChecked: false
      };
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
   render() {
      return (
         <div className="notification-settings col col-md-12">
            <div className="row">
               <Checkbox label="SMS"
                  checked={this.state.smsChecked}
                  onCheck={this.onSmsCheck} />
            </div>
            <div className="row">
               <Checkbox label="Email"
                  onCheck={this.onEmailCheck}
                  checked={this.state.emailChecked} />
            </div>
         </div>
      )
   }
}
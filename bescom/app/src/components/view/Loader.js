import React, { Component } from "react";

export default class Loader extends Component {
   render() {
      const styles = {
         container: {
            height: "100%",
            textAlign: "center",
            fontSize: "2rem"
         },
         loader: {
            position: "absolute",
            top: "20vh",
            left: "30vw"
         },
         icon:{
            paddingRight: "5px"
         }
      };
      return (
         <div style={styles.container}>
            <span style={styles.loader}>
               <i className="fa fa-spinner fa-spin" style={styles.icon}/>
               <span>Loading map...</span>
            </span>
         </div>
      );
   }
}
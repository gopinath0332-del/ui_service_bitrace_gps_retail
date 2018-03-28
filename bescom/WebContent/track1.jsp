<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>
<html lang="en">
<head>
<meta http-equiv="cache-control" content="max-age=0" />
<meta http-equiv="cache-control" content="no-cache" />
<meta http-equiv="expires" content="0" />
<meta http-equiv="expires" content="Tue, 01 Jan 1980 1:00:00 GMT" />
<meta http-equiv="pragma" content="no-cache" />
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<!-- Meta, title, CSS, favicons, etc. -->
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="SHORTCUT ICON" type="image/x-icon"
	href="${pageContext.request.contextPath}/resources/resources/images/fav_icon.png">

<title>BESCOM - TRACK</title>
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/icon.css"
	rel="stylesheet">
<!-- Bootstrap -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap.min.css"
	rel="stylesheet">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
	rel="stylesheet">
<!-- Custom Theme Style -->
<link
	href="${pageContext.request.contextPath}/resources/resources/build/css/custom.min.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/style.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/menubar.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/components.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/user_reg.css"
	rel="stylesheet">

<style>
.pad-00 {
	padding: 0px 0px !important;
}

.usermodal .modal-dialog {
	width: 30%;
}

#refreshID {
	top: 32%;
	bottom: 0;
}

#refreshID .modal-dialog {
	width: 30%;
}

#refreshID .modal-footer {
	border: none;
}

#refreshID h4 {
	color: #333;
}
#refreshID .modal-backdrop.in {
    opacity:0.8;
}
</style>
</head>

<body style="overflow-x: hidden; overflow-y: hidden;">

	<section class="header-fixed">
		<div class="container-fluid">
		<div class="col-md-1  col-sm-1 col-xs-1 pad-00">
		
			<div class="col-md-6  col-sm-6 col-xs-6 pad-00">
				<a href="#menu" id="toggle"> <i
					class="fa fa-bars dropdown-toggle" id="menu-click"
					data-toggle="dropdown"></i>
				</a>

				<div id="menu">
					<ul id="menu-left-toggle" class="dropdown">
						<li><a href="${pageContext.request.contextPath}/home">Home</a></li>
						<!-- <li><a href="javascript:viewDashboard()">Dashboard</a></li> -->
						<li onclick="dashbtn()"><span>Dashboard <i
								class="fa fa-caret-down uuu" aria-hidden="true"></i>
						</span></li>
						<div id="dash-bn">
							<li><a
								href="${pageContext.request.contextPath}/consolidated">Consolidated
									Report </a></li>
							<li><a
								href="${pageContext.request.contextPath}/groupdashboard">Group</a></li>
						</div>
						<li class="divider"></li>
						<li><a href="${pageContext.request.contextPath}/track">Track</a></li>
						<%-- <li><a href="${pageContext.request.contextPath}/track1">Track 1</a></li> --%>
						<li><a href="${pageContext.request.contextPath}/trace">Trace</a></li>
						<%-- <li><a href="${pageContext.request.contextPath}/trackHistory">Trace 1</a></li> --%>
						<c:if test="${userObject == 'Admin'}">
							<li><a href="${pageContext.request.contextPath}/fuseEngine">Immobilizer</a></li>
						</c:if>
						<li class="divider"></li>
						<c:if test="${userObject == 'Admin'}">
							<li>
							<li><a href="#">Administration</a></li>
							</li>

							<div id="admin-click">
								<li onclick="showadminmenum()"><span>Management <i
										class="fa fa-caret-down" aria-hidden="true"></i>
								</span></li>
								<div id="admin-clickm">
									<li><a href="${pageContext.request.contextPath}/group">Group
									</a></li>
									<li><a href="${pageContext.request.contextPath}/subgroup">Subgroup</a></li>
									<li><a href="${pageContext.request.contextPath}/vehicle">Vehicle</a></li>
									<li><a href="${pageContext.request.contextPath}/employee">Employee</a></li>
									<li><a href="${pageContext.request.contextPath}/device">Device</a></li>
								</div>


								<li onclick="showadminmenum2()"><span>Mapping <i
										class="fa fa-caret-down" aria-hidden="true"></i>
								</span></li>
								<div id="admin-clickm2">
									<li><a
										href="${pageContext.request.contextPath}/vehiclemapping">Vehicle</a></li>
									<li><a
										href="${pageContext.request.contextPath}/employeemapping">Employee</a></li>
									<li><a
										href="${pageContext.request.contextPath}/groupmapping">Group</a></li>
									<li><a href="${pageContext.request.contextPath}/uservehicles">User Vehicles</a></li>
									<li><a
										href="${pageContext.request.contextPath}/addSosNumber">SOS
											Number</a></li>
									<li><a href="${pageContext.request.contextPath}/boundary">Boundary</a></li>
								</div>


								<li id="submenuextra"><a
									href="${pageContext.request.contextPath}/registration">User
										Registration</a></li>

							</div>
							<li class="divider"></li>
						</c:if>
					</ul>
				</div>
			</div>
			
			<div class="col-md-6  col-sm-6 col-xs-6 pad-00">
			
						<a href="${pageContext.request.contextPath}/home">
						<i class="fa fa-home" aria-hidden="true" style="color: #fff;font-size: 28px;margin-top: 12px;"></i></a>
					
					</div>
				</div>	
			<div class="col-md-2  col-sm-2 col-xs-2 pad-00" id="logo">
			
				<img
					src="${pageContext.request.contextPath}/resources/resources/images/bes.png"
					class="img-responsive">
			</div>
			<div class="col-md-6  col-sm-6 col-xs-6 main-heading center">
				<p>Vehicle Tracking System</p>
			</div>
			<!-- <div class="col-md-1" id="alarm1" >
			<span id="drop-down" onclick="showadminmenumset7()"
					style="cursor: pointer;"><i style="margin-top: 35px;" class="fa fa-bell" aria-hidden="true"></i> <span class="badge" id="overAllCount"></span> </span>
				<div class="menu-right-toggle" id="admin-clickm7">
					<ul class="menu-inner-disp">
						<li><a href="">Boundary <span class="badge" id="boundaryCount"></span></a></li>
						<li><a href="">SOS <span class="badge" id="sosCount"></span></a></li>
						<li><a href="">Speed <span class="badge" id="speedCount"></span></a></li>
					</ul>
				</div>
			</div> -->
			<div class="col-md-2  col-sm-2 col-xs-2" id="username">
				<span>${userName}</span>
			</div>
			<div class="col-md-1  col-sm-1 col-xs-1" id="dropdown-right">

				<span id="drop-down" onclick="showadminmenumset()"
					style="cursor: pointer;"><i class="fa fa-cog fa-6"
					aria-hidden="true"></i></span>

				<div class="menu-right-toggle" id="admin-clickm4">
					<ul class="menu-inner-disp">
						<c:if test="${userObject == 'Admin'}">
							<li><a href="#" onclick="showadminmenumsett()">Settings
									<i class="fa fa-caret-down" aria-hidden="true"></i>
							</a></li>
							<div class="action-menu" id="admin-clickm5">
								<ul id="act1-ul">
									<li><a href="${pageContext.request.contextPath}/action">Action
											Owner</a></li>
									<li><a
										href="${pageContext.request.contextPath}/actionmapping">Action
											Mapping</a></li>
								</ul>
							</div>
						</c:if>
						<li><a target=_blank 
						href="${pageContext.request.contextPath}/resources/resources/helpdocument/Tracking_Application_Help.pdf">Help</a></li>
						<li><a href="javascript:logout()">Logout</a></li>
						<li class="divider12"></li>
						<li><a href="">About VTS</a></li>
					</ul>
				</div>

			</div>
		</div>
	</section>

	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">
	<div class="container">
		<div class="main_container">
			<div class="modal fade usermodal" id="myModal" role="dialog">
				<div class="modal-dialog">
					<div class="modal-content">
						<div class="modal-header">
							<button type="button" class="close"
								data-dismiss="modal">&times;</button>
							<h4 class="modal-title">Select vehicle to track</h4>
						</div>
						<div class="modal-body">
							<div class="container">
								<div class="row">
									<div id="message"
										style="font-size: 15px; height: 34px; width: 100%; text-align: center;"></div>
									<div class="col-lg-12">
										<div class="col-sm-12">
											<div class="form-group row">
												<select class="form-control" id="groupList">
													<option value="0">Select Group</option>
												</select>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<select class="form-control" id="selectSubGroup">
													<option value="0" >Select Sub-Group</option>
												</select>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<select class="form-control" id="vehiclesList">
													<option value="0">Select Vehicle</option>
												</select>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<button type="button" onclick="getDetailsForVehicle()"
												 class="btn btn-default button-create" style="width: 100%; border-radius: 5px 5px 5px 5px;">
												 Submit</button>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="modal fade" id="refreshID" tabindex="-1" role="dialog"
				aria-labelledby="exampleModalLabel" aria-hidden="true">
				<div class="modal-dialog" role="document">
					<div class="modal-content">
						<div class="modal-body">
							<h4>Click Refresh To Continue Tracking</h4>
						</div>
						<div class="modal-footer">
							<button type="button" class="btn btn-warning" onclick="freshAgain();">Refresh</button>
						</div>
					</div>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12   col-sm-12 col-xs-12 pad-00">
					<div class="col-md-12   col-sm-12 col-xs-12 pad-00">
						<button class="btn btn-primary" type="button"
							onclick="viewSelectVehicle()"
							style="position: absolute; padding: 4px 0px; top: 9px; right: 115px; box-shadow: 3px 3px 9px 3px #807d5c; background-color: #fff; width: 30px; height: 30px; z-index: 1000;">
							<i class="fa fa-search" style="color: #000;"></i>
						</button>
						<div id="map"
							style="width: 100%; height: 90vh !important; overflow: visible;"></div>
						<canvas class="canvas" id="myCanvas" width="200" height="170"
							style="position: absolute; bottom: 5px; right: 40px;">
						</canvas>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="footer1">
		<div class="container">
			<span class="powered">Powered by Bitrace Technologies</span>
		</div>
	</div>

	<!-- jQuery -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/jquery/dist/jquery.min.js"></script>
	<!-- Bootstrap -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/js/bootstrap.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/common.js"></script>
	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/datatables.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/tab.js"></script>
	<script
		src="http://maps.google.com/maps?file=api&amp;v=2&amp;sensor=false&amp;key=AIzaSyC3CtQDjwYnSrh_4wNfYbPaM4syRrC93FM"
		type="text/javascript"></script>
	<script
		src="https://maps.googleapis.com/maps/api/js?libraries=geometry&amp;key=AIzaSyC3CtQDjwYnSrh_4wNfYbPaM4syRrC93FM"></script>

	<script type="text/javascript">
		var map;
		var markers = [];
		var myVar;
		var position;
		var marker = null;
		var polyline = null;
		var poly2 = null;
		var speed = 0.000005,wait = 0;
		var infowindow = null;
		var timerHandle = null;
		var vehDetails;
		var lastTimeStamp;
		var lastStatus ="";
		var tempLastTimeStamp;
		
		$(document).ready(function() {
            map = new google.maps.Map(document.getElementById('map'), {
    			zoom : 7,
    			center : new google.maps.LatLng(13.067439, 80.237617),
    			mapTypeId : google.maps.MapTypeId.ROADMAP,
    			mapTypeControl: true,
    	        mapTypeControlOptions: {
    	            style: google.maps.MapTypeControlStyle.VERTICAL_BAR,
    	            position: google.maps.ControlPosition.TOP_RIGHT
    	        }
    		});
            
            var rendererOptions = {
            		suppressMarkers:true,
            	    map: map
            };

            polyline = new google.maps.Polyline({
              path: [],
              strokeWeight: 0
            });
            poly2 = new google.maps.Polyline({
              path: [],
              strokeWeight: 0
            });
			showGroupList();
			draw(0);
			
			var url = window.location.href;
			var vehId = url.split('=')[1];
			if(vehId != undefined){
				var groupName = "";
	        	var subGroupName = "";
	        	 
	        	$.ajax({
	    			url : "getSubGroup",
	    			data : "vehicleId="+vehId,
	    			async : false,
	    			success : function(response) {
	    				subGroupName = response.id;
	    				groupName = response.group.id;
	    			},
	    			error : function(response) {
	    				displayMessage("Error" + response);
	    			},
	    			method : "GET"
	    		});
	        	$("#groupList").val(groupName);
	        	getSubGroupForGroup(groupName);
	        	$("#selectSubGroup").val(subGroupName);
	        	getVehicleForGroup(subGroupName);
				$("#vehiclesList").val(vehId);
				getDetailsForVehicle();
			}
			else{
				$("#myModal").modal('show');
			}
		});
		
		function getAllDeviceDetails(vehicleId){
			$.ajax({
				url : "getTrackList1DetailsVeh",
				async : false,
				data : "vehicleId="+vehicleId,
				success : function(response) {
					vehDetails = response;
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}
		
		function viewSelectVehicle(){
			$("#myModal").modal('show');
		}
		
		$("#groupList").change(function() {
			var groupId = $("#groupList").val();
			if(groupId == 0){
				$("#selectSubGroup").empty(); 
				$("#selectSubGroup").append($('<option></option>').val("0").html("Select Sub-Group")); 
				$("#vehiclesList").empty(); 
				$("#vehiclesList").append($('<option></option>').val("0").html("Select Vehicle"));
			}
			else{
				$("#vehiclesList").empty(); 
				$("#vehiclesList").append($('<option></option>').val("0").html("Select Vehicle"));
				getSubGroupForGroup(groupId);
			}
		});
		
		function getSubGroupForGroup(groupId){
			$.ajax({
				url : "getSubGroupForGroup",
				data : "groupId="+groupId,
				async : false,
				success : function(response) {
					showSelectedSubGroup(response, "#selectSubGroup", "Select Sub-Group");
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}
		
		function showSelectedSubGroup(List, fieldId, fieldText){
			var fieldId = $(fieldId);
			fieldId.empty();
			fieldId.append($('<option></option>').val("0").html(fieldText));
			if (List != undefined && List.length > 0) {
				$.each(List, function(i) {
					var object = List[i];
					fieldId.append($('<option></option>').val(object[0]).html(
							object[1]));
				});
			}
		}
		
		function deviceDetails(locations) {
			for (var i = 0; i < locations.length; i++) {
				 infoTagFunction(locations, i);
			}
		}
		
		function infoTagFunction(response, count) {
			var URL = $('#fullURL').val();
			var deviceId = response[count][0];
			var vehicleNumber = vehDetails[2];
			lastTimeStamp = response[count][4];
			var date= new Date(response[count][4]).toLocaleDateString();
			var time = new Date(response[count][4]).toLocaleTimeString();
			var vehicleId = vehDetails[1];
			var employeeName = vehDetails[3];
			
			var displayStatus = document.getElementById("infoTable"+deviceId);
			if(displayStatus == null){
				displayStatus = "none";
			}
			else{
				displayStatus = document.getElementById("infoTable"+deviceId).style.display;
			}
			var infowindow = new google.maps.InfoWindow();
			
			marker = null;
			
			for (var i = 0; i < markers.length; i++) {
	            if (markers[i].id == deviceId) {
	            	marker = markers[i];
	            	break;
	            }
	        }
			
			var viewDetails = "View more";
			if(displayStatus == ""){
				viewDetails = "Hide details";
			}
			var tagInfo = "<table id='infoTable"+deviceId+"' width='280' style='font-weight: bold;color:black;display:"+displayStatus+";'>";
			var accStatus = response[count][5];
			if(accStatus.trim() == "00"){
				accStatus = "OFF";
			}else if(accStatus.trim() == "01"){
				accStatus = "ON";
			}
			if(lastStatus != accStatus){
				lastStatus = accStatus;
				tempLastTimeStamp = new Date();
			}			
			var geocoder = new google.maps.Geocoder;
			var latlng = {lat: parseFloat(response[count][1]), lng: parseFloat(response[count][2])};
			
			var groupName = vehDetails[6];
			var subGroupName = vehDetails[5];
			
			tagInfo += "<tr width='100%'><td width='45%'>Group</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ groupName + "</td></tr>";
			
			tagInfo += "<tr width='100%'><td width='45%'>Subgroup</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ subGroupName + "</td></tr>";
			tagInfo += "<tr><td width='45%'>Speed</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
					+ response[count][3] + " km</td></tr>";
			
			tagInfo += "<tr><td width='45%'>Latitude</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
					+ response[count][1] + "</td></tr>";
			tagInfo += "<tr><td width='45%'>Longitude</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
					+ response[count][2] + "</td></tr>";
					
			tagInfo += "<tr width='100%'><td width='45%'>Last Track Time </td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ date+ " " + time + "</td></tr>";
			
			tagInfo +="</td></tr></table>";
			
			var vehicleRunning = response[count][3];
			
			tagInfo += "<table  id='info"+deviceId+"' width='280' style='font-weight: bold;color:black;display:table;' >";
			
			tagInfo += "<tr><td width='45%'>Vehicle&nbsp;Number</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ vehicleNumber + "</td></tr>";
			tagInfo += "<tr><td width='45%'>Employee</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ employeeName + "</td></tr>";
				
			if(accStatus.trim() == "OFF"){
	              tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"+URL+"/resources/resources/images/red.png'  style='width:15px;height:15px;'>&nbsp;&nbsp;"+"OFF"+"</td></tr>";
	        }else if(accStatus.trim() == "ON" && parseInt(vehicleRunning) == 0){
	            accStatus = "idle";
	              tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"+URL+"/resources/resources/images/blue.png' style='width:15px;height:15px;'>&nbsp;&nbsp;"+"IDLE"+"</td></tr>";
	        }else if(accStatus.trim() == "ON" && parseInt(vehicleRunning) > 0){
	              accStatus = "Running";
	              tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"+URL+"/resources/resources/images/green.png' style='width:15px;height:15px;'>&nbsp;&nbsp;"+"RUNNING"+"</td></tr>";
	        }
			
			tagInfo +="<tr><td colspan='3' width='100%'><div id='div"+deviceId+"' onclick='showMoreINfo(\""+deviceId+"\")' style='cursor: pointer;padding:10px 0px;'>";
			tagInfo +="<u>"+viewDetails+"</u>";
			tagInfo +="</div></td></tr></table>";
			
			draw(parseInt(vehicleRunning));
			
			if(marker != null){
				directionsService = marker.dirSer;
				infowindow = marker.infoWind;
				infowindow.setContent(tagInfo);
			}
			else{ 
				marker = new google.maps.Marker({
					position : new google.maps.LatLng(response[count][1],
							response[count][2]),
				    map: map,
				    icon: icon
				});
				
				marker.id = deviceId;
				marker.infoWind = infowindow;
				marker.tempLat = response[count][1];
				marker.tempLang = response[count][2];
				
				infowindow.setContent(tagInfo);
				infowindow.open(map, marker); 
				google.maps.event.addListener(marker, 'click',
				(function(marker, count) {
					return function() {
						infowindow.setContent(tagInfo);
						infowindow.open(map, marker);

					}
				})(marker, count));
				map.setCenter(marker.getPosition());
				map.setZoom(17);
				markers.push(marker);
			} 
			calcRoute(marker,response[count][1],response[count][2],vehicleId);
		}
		
		function showMoreINfo(deviceId){
			var tableStatus = document.getElementById("infoTable" + deviceId);
			if (tableStatus.style.display === "none") {
				$("#infoTable"+deviceId).show();
				document.getElementById("div" + deviceId).innerHTML = "<u>Hide details</u>";
			} else {
				$("#infoTable"+deviceId).hide();
				document.getElementById("div" + deviceId).innerHTML = "<u>View more</u>";
			}
		}
		
		function setMapOnAll() {
			for (var i = 0; i < markers.length; i++) {
				markers[i].setMap(map);
			}
		}

		function clearMarkers() {
			for (var i = 0; i < markers.length; i++) {
				markers[i].setMap(null);
			}
			markers = [];
		}
		
		function getDetailsForVehicle(){
			clearTimeout(myVar);
			clearMarkers();
			var selectGroup = $("#groupList").val();
			var selectSubGroup = $("#selectSubGroup").val();
			var vehicleId = $("#vehiclesList").val();
			if(selectGroup == "0"){
				displayMessage("Group must be selected");
				return false;
			}
			if(selectSubGroup == "0"){
				displayMessage("Sub Group must be selected");
				return false;
			}
			if(vehicleId == 0){
				displayMessage("Please select vehicle");
				return false;
			}
			$("#myModal").modal('hide');
			getAllDeviceDetails(vehicleId);
			getLocationForVehicle(vehicleId);
		}
		
		function showGroupList(){
			$.ajax({
				url : "getGroupList",
				async : false,
				success : function(response) {
					groupList(response);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}  
		
		function groupList(response){
			var fieldId = $("#groupList");
			fieldId.empty();
			fieldId.append(
			        $('<option></option>').val("0").html("Select Group")
			    );
			if(response != undefined && response.length > 0) {
				$.each(response, function(i) {
					var object = response[i];
					fieldId.append(
				        $('<option></option>').val(object.id).html(object.groupName)
				    );
				});
			}
		}
		
		function vehiclesListAppend(response){
			var fieldId = $("#vehiclesList");
			fieldId.empty();
			fieldId.append(
			        $('<option></option>').val("0").html("Select Vehicle")
			    );
			if(response != undefined && response.length > 0) {
				$.each(response, function(i) {
					var object = response[i].vehicle;
					fieldId.append(
				        $('<option></option>').val(object.id).html(object.vehicleCode+"-"+object.vehicleNumber.toUpperCase())
				    );
				});
			}
		}
		
		function getLocationForVehicle(vehicleId){
			$.ajax({
				url : "getTrackList1LatLongVeh",
				data : "deviceId="+vehDetails[0],
				async : false,
				success : function(response) {
					deviceDetails(response);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}
		
		function getLocationForVehicleLive(vehicleId){
			$.ajax({
				url : "getTrackListLiveTracking",
				data : "deviceId="+vehDetails[0]+"&timeStamp="+lastTimeStamp,
				async : false,
				success : function(response) {
					deviceDetails(response);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}
		
		$("#selectSubGroup").change(function(){
			var groupId = $("#selectSubGroup").val();
			if(groupId == 0){
				$("#vehiclesList").empty(); 
				$("#vehiclesList").append($('<option></option>').val("0").html("Select Vehicle"));
			}
			else{
				getVehicleForGroup(groupId);
			}
		});
		
		function getVehicleForGroup(groupId){
			$.ajax({
				url : "getGroupMappingListForGroupId",
				data : "groupId="+groupId,
				async : false,
				success : function(response) {
					vehiclesListAppend(response.groupMapDetails);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}
		
		var steps = [];

		function freshAgain(){
			var vehicleId = $("#vehiclesList").val();
			tempLastTimeStamp = new Date();
			$("#refreshID").modal('hide');
			myVar = setTimeout(function(){ getLocationForVehicleLive(vehicleId); }, 5000);
		}
		
		function calcRoute(markerObj,lat,longt,vehicleId) {
		  if (timerHandle) {
		    clearTimeout(timerHandle);
		  }
		  polyline = new google.maps.Polyline({
		    path: [],
		    strokeWeight: 0
		  });
		  poly2 = new google.maps.Polyline({
		    path: [],
		    strokeWeight: 0
		  });
		 
		  var travelMode = google.maps.DirectionsTravelMode.WALKING;
		  if(markerObj.tempLat == lat && 
				  markerObj.tempLang == longt){
			  console.log("tempLastTimeStamp "+tempLastTimeStamp);
			  var today = new Date();
			  console.log("current time "+today);
			  today.setMinutes(today.getMinutes() - 15); 
			  if(today > tempLastTimeStamp){
				  console.log("greater");
				  $("#refreshID").modal({
				      backdrop: 'static'
				    });
			  }else{
				  myVar = setTimeout(function(){ getLocationForVehicleLive(vehicleId); }, 5000);
			  }
		  }
		  else{
			  tempLastTimeStamp = new Date();
			  var parts = [];
			  var jsonData = {};
			  jsonData["lat"] = parseFloat(markerObj.tempLat);
			  jsonData["lng"] = parseFloat(markerObj.tempLang);
			  parts.push(jsonData);
			  var jsonData1 = {};
			  jsonData1["lat"] = parseFloat(lat);
			  jsonData1["lng"] = parseFloat(longt);
			  parts.push(jsonData1);
			  endLocation = new Object();
			  var endLatLng = new google.maps.LatLng(
						parseFloat(lat),
						parseFloat(longt));
			  endLocation.latlng = endLatLng;
			  polyline = new google.maps.Polyline({
		          path: parts,
		          geodesic: true,
		          strokeWeight: 0
			  });
			  polyline.setMap(map);
			  console.log(getDistance(markerObj.tempLat,markerObj.tempLang,lat,longt));
			  var distanceTemp = getDistance(markerObj.tempLat,markerObj.tempLang,lat,longt);
			  step =  parseInt(distanceTemp/50);
			  if(step == 0 || step == "0"){
                  step =1;
              }
			  markerObj.tempLat = lat;
			  markerObj.tempLang = longt;
			  startAnimation(markerObj,vehicleId);
		  }
		}

		var rad = function(x) {
			return x * Math.PI / 180;
		};

		function getDistance(p1Lat,p1Lng,p2Lat, p2Lng) {
			  var R = 6378137; // Earth’s mean radius in meter
			  var dLat = rad(p2Lat - p1Lat);
			  var dLong = rad(p2Lng - p1Lng);
			  var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
			    Math.cos(rad(p1Lat)) * Math.cos(rad(p2Lat)) *
			    Math.sin(dLong / 2) * Math.sin(dLong / 2);
			  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
			  var d = R * c;
			  return d; // returns the distance in meter
		}
		
		var step = 1; // 5; // metres
		var tick = 100; // milliseconds
		var eol;
		var k = 0;
		var stepnum = 0;
		var speed = "";
		var lastVertex = 1;

		//=============== animation functions ======================
		function updatePoly(d) {
		  // Spawn a new polyline every 20 vertices, because updating a 100-vertex poly is too slow
		  if (poly2.getPath().getLength() > 20) {
			  poly2 = new google.maps.Polyline([polyline.getPath().getAt(lastVertex - 1)]);
		    // map.addOverlay(poly2)
		  }

		  if (polyline.GetIndexAtDistance(d) < lastVertex + 2) {
		    if (poly2.getPath().getLength() > 1) {
		    	poly2.getPath().removeAt(poly2.getPath().getLength() - 1);
		    }
		    poly2.getPath().insertAt(poly2.getPath().getLength(), polyline.GetPointAtDistance(d));
		  } else {
			  poly2.getPath().insertAt(poly2.getPath().getLength(), endLocation.latlng);
		  }
		}

		function animate(d,markerObj,vehicleId) {
		  if (d > eol) {
		    map.panTo(endLocation.latlng); 
		    markerObj.setPosition(endLocation.latlng);
		    getLocationForVehicleLive(vehicleId);
		    return;
		  }
		  var p = polyline.GetPointAtDistance(d);
		  map.panTo(p);
		  var lastPosn = markerObj.getPosition();
		  markerObj.setPosition(p);
		  var heading = google.maps.geometry.spherical.computeHeading(lastPosn, p);
		  icon.rotation = heading;
		  markerObj.setIcon(icon);
		  updatePoly(d);
		  
		  timerHandle = setTimeout(function(){ animate((d + step),markerObj,vehicleId); }, tick);
		}

		function startAnimation(markerObj,vehicleId) {
		  eol = polyline.Distance();
		  map.setCenter(polyline.getPath().getAt(0)); 
		  markerObj.setPosition(polyline.getPath().getAt(0));
		  markerObj.setIcon(icon);
		  markerObj.setMap(map);
		  
		  poly2 = new google.maps.Polyline({
		    path: [polyline.getPath().getAt(0)],
		    strokeWeight: 0
		  });
		  // map.addOverlay(poly2);
		  
		  setTimeout(function(){ animate(1,markerObj,vehicleId); }, tick);
		  // Allow time for the initial map display
		}

		//=============== ~animation funcitons =====================

		var car = "M17.402,0H5.643C2.526,0,0,3.467,0,6.584v34.804c0,3.116,2.526,5.644,5.643,5.644h11.759c3.116,0,5.644-2.527,5.644-5.644 V6.584C23.044,3.467,20.518,0,17.402,0z M22.057,14.188v11.665l-2.729,0.351v-4.806L22.057,14.188z M20.625,10.773 c-1.016,3.9-2.219,8.51-2.219,8.51H4.638l-2.222-8.51C2.417,10.773,11.3,7.755,20.625,10.773z M3.748,21.713v4.492l-2.73-0.349 V14.502L3.748,21.713z M1.018,37.938V27.579l2.73,0.343v8.196L1.018,37.938z M2.575,40.882l2.218-3.336h13.771l2.219,3.336H2.575z M19.328,35.805v-7.872l2.729-0.355v10.048L19.328,35.805z";
		var icon = {
		  path: car,
		  scale: .7,
		  strokeColor: 'white',
		  strokeWeight: .10,
		  fillOpacity: 1,
		  fillColor: '#800000',
		  offset: '5%',
		  // rotation: parseInt(heading[i]),
		  anchor: new google.maps.Point(10, 25) // orig 10,50 back of car, 10,0 front of car, 10,25 center of car
		};

		/*********************************************************************\
		*                                                                     *
		* epolys.js                                          by Mike Williams *
		* updated to API v3                                  by Larry Ross    *
		*                                                                     *
		* A Google Maps API Extension                                         *
		*                                                                     *
		* Adds various Methods to google.maps.Polygon and google.maps.Polyline *
		*                                                                     *
		* .Contains(latlng) returns true is the poly contains the specified   *
		*                   GLatLng                                           *
		*                                                                     *
		* .Area()           returns the approximate area of a poly that is    *
		*                   not self-intersecting                             *
		*                                                                     *
		* .Distance()       returns the length of the poly path               *
		*                                                                     *
		* .Bounds()         returns a GLatLngBounds that bounds the poly      *
		*                                                                     *
		* .GetPointAtDistance() returns a GLatLng at the specified distance   *
		*                   along the path.                                   *
		*                   The distance is specified in metres               *
		*                   Reurns null if the path is shorter than that      *
		*                                                                     *
		* .GetPointsAtDistance() returns an array of GLatLngs at the          *
		*                   specified interval along the path.                *
		*                   The distance is specified in metres               *
		*                                                                     *
		* .GetIndexAtDistance() returns the vertex number at the specified    *
		*                   distance along the path.                          *
		*                   The distance is specified in metres               *
		*                   Returns null if the path is shorter than that      *
		*                                                                     *
		* .Bearing(v1?,v2?) returns the bearing between two vertices          *
		*                   if v1 is null, returns bearing from first to last *
		*                   if v2 is null, returns bearing from v1 to next    *
		*                                                                     *
		*                                                                     *
		***********************************************************************
		*                                                                     *
		*   This Javascript is provided by Mike Williams                      *
		*   Blackpool Community Church Javascript Team                        *
		*   http://www.blackpoolchurch.org/                                   *
		*   http://econym.org.uk/gmap/                                        *
		*                                                                     *
		*   This work is licenced under a Creative Commons Licence            *
		*   http://creativecommons.org/licenses/by/2.0/uk/                    *
		*                                                                     *
		***********************************************************************
		*                                                                     *
		* Version 1.1       6-Jun-2007                                        *
		* Version 1.2       1-Jul-2007 - fix: Bounds was omitting vertex zero *
		*                                add: Bearing                         *
		* Version 1.3       28-Nov-2008  add: GetPointsAtDistance()           *
		* Version 1.4       12-Jan-2009  fix: GetPointsAtDistance()           *
		* Version 3.0       11-Aug-2010  update to v3                         *
		*                                                                     *
		\*********************************************************************/

		// === first support methods that don't (yet) exist in v3
		google.maps.LatLng.prototype.distanceFrom = function(newLatLng) {
		  var EarthRadiusMeters = 6378137.0; // meters
		  var lat1 = this.lat();
		  var lon1 = this.lng();
		  var lat2 = newLatLng.lat();
		  var lon2 = newLatLng.lng();
		  var dLat = (lat2 - lat1) * Math.PI / 180;
		  var dLon = (lon2 - lon1) * Math.PI / 180;
		  var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
		  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
		  var d = EarthRadiusMeters * c;
		  return d;
		}

		google.maps.LatLng.prototype.latRadians = function() {
		  return this.lat() * Math.PI / 180;
		}

		google.maps.LatLng.prototype.lngRadians = function() {
		  return this.lng() * Math.PI / 180;
		}

		// === A method which returns the length of a path in metres ===
		google.maps.Polygon.prototype.Distance = function() {
		  var dist = 0;
		  for (var i = 1; i < this.getPath().getLength(); i++) {
		    dist += this.getPath().getAt(i).distanceFrom(this.getPath().getAt(i - 1));
		  }
		  return dist;
		}

		// === A method which returns a GLatLng of a point a given distance along the path ===
		// === Returns null if the path is shorter than the specified distance ===
		google.maps.Polygon.prototype.GetPointAtDistance = function(metres) {
		  // some awkward special cases
		  if (metres == 0) return this.getPath().getAt(0);
		  if (metres < 0) return null;
		  if (this.getPath().getLength() < 2) return null;
		  var dist = 0;
		  var olddist = 0;
		  for (var i = 1;
		    (i < this.getPath().getLength() && dist < metres); i++) {
		    olddist = dist;
		    dist += this.getPath().getAt(i).distanceFrom(this.getPath().getAt(i - 1));
		  }
		  if (dist < metres) {
		    return null;
		  }
		  var p1 = this.getPath().getAt(i - 2);
		  var p2 = this.getPath().getAt(i - 1);
		  var m = (metres - olddist) / (dist - olddist);
		  return new google.maps.LatLng(p1.lat() + (p2.lat() - p1.lat()) * m, p1.lng() + (p2.lng() - p1.lng()) * m);
		}

		// === A method which returns an array of GLatLngs of points a given interval along the path ===
		google.maps.Polygon.prototype.GetPointsAtDistance = function(metres) {
		  var next = metres;
		  var points = [];
		  // some awkward special cases
		  if (metres <= 0) return points;
		  var dist = 0;
		  var olddist = 0;
		  for (var i = 1;
		    (i < this.getPath().getLength()); i++) {
		    olddist = dist;
		    dist += this.getPath().getAt(i).distanceFrom(this.getPath().getAt(i - 1));
		    while (dist > next) {
		      var p1 = this.getPath().getAt(i - 1);
		      var p2 = this.getPath().getAt(i);
		      var m = (next - olddist) / (dist - olddist);
		      points.push(new google.maps.LatLng(p1.lat() + (p2.lat() - p1.lat()) * m, p1.lng() + (p2.lng() - p1.lng()) * m));
		      next += metres;
		    }
		  }
		  return points;
		}

		// === A method which returns the Vertex number at a given distance along the path ===
		// === Returns null if the path is shorter than the specified distance ===
		google.maps.Polygon.prototype.GetIndexAtDistance = function(metres) {
		    // some awkward special cases
		    if (metres == 0) return this.getPath().getAt(0);
		    if (metres < 0) return null;
		    var dist = 0;
		    var olddist = 0;
		    for (var i = 1;
		      (i < this.getPath().getLength() && dist < metres); i++) {
		      olddist = dist;
		      dist += this.getPath().getAt(i).distanceFrom(this.getPath().getAt(i - 1));
		    }
		    if (dist < metres) {
		      return null;
		    }
		    return i;
		  }
		  // === Copy all the above functions to GPolyline ===
		google.maps.Polyline.prototype.Distance = google.maps.Polygon.prototype.Distance;
		google.maps.Polyline.prototype.GetPointAtDistance = google.maps.Polygon.prototype.GetPointAtDistance;
		google.maps.Polyline.prototype.GetPointsAtDistance = google.maps.Polygon.prototype.GetPointsAtDistance;
		google.maps.Polyline.prototype.GetIndexAtDistance = google.maps.Polygon.prototype.GetIndexAtDistance;
				
		    </script>

	<script>
			  
			 final LatLng SomePos = new LatLng(12.7796354, 77.4159606);

		    try {
		        if (googleMap == null) {
		            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.HONEYCOMB) {
		                googleMap = ((MapFragment) getFragmentManager().findFragmentById(R.id.map)).getMap();
		            }
		        }
		        /* googleMap.setMapType(GoogleMap.MAP_TYPE_NORMAL);
		        googleMap.setMyLocationEnabled(true);
		        googleMap.setTrafficEnabled(false);
		        googleMap.setIndoorEnabled(false);
		        googleMap.setBuildingsEnabled(true);
		        googleMap.getUiSettings().setZoomControlsEnabled(true);
		        googleMap.moveCamera(CameraUpdateFactory.newLatLng(SomePos));
		        googleMap.moveCamera(CameraUpdateFactory.newCameraPosition(new CameraPosition.Builder()
		                .target(googleMap.getCameraPosition().target)
		                .zoom(17)
		                .bearing(30)
		                .tilt(45)
		                .build()));

		        myMarker = googleMap.addMarker(new MarkerOptions()
		                .position(SomePos)
		                .icon(BitmapDescriptorFactory.fromResource(R.mipmap.ic_launcher))
		                .title("Hello world"));  */


		        googleMap.setOnMarkerClickListener(new GoogleMap.OnMarkerClickListener() {
		            @Override
		            public boolean onMarkerClick(Marker arg0) {

		                final LatLng startPosition = myMarker.getPosition();
		                final LatLng finalPosition = new LatLng(12.7801569, 77.4148528);
		                final Handler handler = new Handler();
		                final long start = SystemClock.uptimeMillis();
		                final Interpolator interpolator = new AccelerateDecelerateInterpolator();
		                final float durationInMs = 3000;
		                final boolean hideMarker = false;

		                handler.post(new Runnable() {
		                    long elapsed;
		                    float t;
		                    float v;

		                    @Override
		                    public void run() {
		                        // Calculate progress using interpolator
		                        elapsed = SystemClock.uptimeMillis() - start;
		                        t = elapsed / durationInMs;

		                        LatLng currentPosition = new LatLng(
		                                startPosition.latitude * (1 - t) + finalPosition.latitude * t,
		                                startPosition.longitude * (1 - t) + finalPosition.longitude * t);

		                        myMarker.setPosition(currentPosition);

		                        // Repeat till progress is complete.
		                        if (t < 1) {
		                            // Post again 16ms later.
		                            handler.postDelayed(this, 16);
		                        } else {
		                            if (hideMarker) {
		                                myMarker.setVisible(false);
		                            } else {
		                                myMarker.setVisible(true);
		                            }
		                        }
		                    }
		                });

		                return true;

		            }

		        });

		    } catch (Exception e) {
		        e.printStackTrace();
		    }
			  
	</script>
	<script>
		function draw(speed)
		{
		      var  canvas = document.getElementById("myCanvas");
		      var  context = canvas.getContext("2d");
		      context.clearRect(0,0,canvas.width, canvas.height);
		      var centerX = canvas.width / 2;
		      var centerY = canvas.height / 1.3;
		      var radius = canvas.height / 2;
	
		      context.beginPath();
		      context.arc(centerX, centerY, radius, Math.PI*0.10, Math.PI*-1.1, true);
	
		      var gradience = context.createRadialGradient(centerX, centerY, radius-radius/2, centerX, centerY, radius-radius/8);
		       gradience.addColorStop(0, '#ff9000');
		       gradience.addColorStop(1, '#000000');
	
		       context.fillStyle = gradience;
		       context.fill();
		       context.closePath();
		       context.restore();
	
			context.beginPath();
			context.strokeStyle = '#ffff00';
			context.translate(centerX,centerY);
			var increment = 5;
			context.font="15px Helvetica";
			for (var i=-18; i<=18; i++)
			{
				angle = Math.PI/30*i;
				sineAngle = Math.sin(angle);
				cosAngle = -Math.cos(angle);
	
				if (i % 5 == 0) {
				context.lineWidth = 8;
				iPointX = sineAngle *(radius -radius/4);
				iPointY = cosAngle *(radius -radius/4);
				oPointX = sineAngle *(radius -radius/7);
				oPointY = cosAngle *(radius -radius/7);
	
				wPointX = sineAngle *(radius -radius/2.5);
				wPointY = cosAngle *(radius -radius/2.5);
				context.fillText((i+18)*increment,wPointX-2,wPointY+4);
				}
				else
				{
				context.lineWidth = 2; 			
				iPointX = sineAngle *(radius -radius/5.5);
				iPointY = cosAngle *(radius -radius/5.5);
				oPointX = sineAngle *(radius -radius/7);
				oPointY = cosAngle *(radius -radius/7);
				}
				context.beginPath();
				context.moveTo(iPointX,iPointY);
				context.lineTo(oPointX,oPointY);
				context.stroke();
				context.closePath();
			}
			var numOfSegments = speed/increment;
			numOfSegments = numOfSegments -18;
			angle = Math.PI/30*numOfSegments;
			sineAngle = Math.sin(angle);
			cosAngle = -Math.cos(angle);
			pointX = sineAngle *(3/4*radius);
			pointY = cosAngle *(3/4*radius);
	
			context.beginPath();
			context.strokeStyle = '#000000';
			context.arc(0, 0, 19, 0, 2*Math.PI, true);
			context.fill();
		        context.closePath();
	
			context.beginPath();    	
			context.lineWidth=6;
			context.moveTo(0,0);
		        context.lineTo(pointX,pointY);
		        context.stroke();
		        context.closePath();
		        context.restore();
		        context.translate(-centerX,-centerY);
		}
	</script>
</body>
</html>
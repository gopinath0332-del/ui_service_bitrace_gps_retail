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

<title>BESCOM - TRACE</title>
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
<link rel="stylesheet"
	href="${pageContext.request.contextPath}/resources/resources/css/jquery-ui.css">
<link rel="stylesheet" type="text/css"
	href="${pageContext.request.contextPath}/resources/resources/css/jquery.timepicker.css" />

<style>
.pad-00 {
	padding: 0px 0px !important;
}

.usermodal .modal-dialog {
	width: 30%;
}

.ui-timepicker-wrapper {
	z-index: 99999 !important;
	width: 100px;
}

.ui-timepicker-wrapper::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #F5F5F5;
}

.ui-timepicker-wrapper::-webkit-scrollbar {
	width: 12px;
	background-color: #F5F5F5;
}

.ui-timepicker-wrapper::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #555;
}

#wrapper {
	position: absolute;
	top: 10px;
}

#over_map {
	position: absolute;
	top: 10px;
	left: 10px;
	z-index: 99;
	bottom: 50px;
}

.x-auto-88 {
	background-color: white;
	margin-top: 400px;
	margin-left: 1150px;
	font-size: 12px;
	font-weight: bold;
	color: black;
}

td, th {
	padding: 4px;
}

input {
	font-size: 13px;
	-webkit-border-radius: 3px;
	-moz-border-radius: 5px;
	border-radius: 5px;
	padding: 3px;
	background: #fff;
	border: 1px solid #aac;
}

input.time {
	width: 100%;
}

input.date {
	width: 90px;
}

.sidebarhome {
	position: absolute;
	width: 20%;
	background: #FFF;
	height: 100vh;
}

.contenthome {
	transform: translate3d(0, 0, 0);
	transition: transform .2s;
	width: 100%;
	padding: 0px;
}

.contenthome.isOpen {
	transform: translate3d(24%, 0, 0);
	width: 80% !important;
}

.contenthome #map {
	width: 100% !important;
}

.contenthome.isOpen #map {
	width: 100%
}

.buttonhome {
	cursor: pointer;
}

.sidebarhome .col-md-12 {padding 0px;
	margin: 15px 0px;
}
</style>
</head>

<body style="overflow-x: hidden; overflow-y: hidden;">

	<section class="header-fixed">
		<div class="container-fluid">
			<div class="col-md-1">
				<a href="#menu" id="toggle"><i
					class="fa fa-bars dropdown-toggle" id="menu-click"
					data-toggle="dropdown"></i></a>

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
						<li><a href="${pageContext.request.contextPath}/trace">Trace</a></li>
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
			<div class="col-md-2" id="logo">
				<img
					src="${pageContext.request.contextPath}/resources/resources/images/bes.png"
					class="img-responsive">
			</div>
			<div class="col-md-6 main-heading center">
				<p>Vehicle Tracking System</p>
			</div>
			<div class="col-md-2" id="username">
				<span>${userName}</span>
			</div>
			<div class="col-md-1" id="dropdown-right">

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
						<li><a href="">Help</a></li>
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
							<h4 class="modal-title">Select vehicle to trace</h4>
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
												<label for="date" class="col-sm-4 col-form-label" style="font-size:14px;">Select date</label>
												<div class="col-sm-8">
													<div class="form-group row">
														<input style="height: 30px;" class="form-control" name="bday"
															id="startdate" placeholder="Start Date" readonly />
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6">
											<div class="form-group row">
												<label for="Email" class="col-sm-6 col-form-label" style="font-size:14px;">Start time</label>
												<div class="col-sm-6">
													<div class="form-group row">
														<input style="height: 30px;" id="stepExample1" placeholder="Start Time"  class="time" />
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6">
											<div class="form-group row">
												<label for="Email" class="col-sm-6 col-form-label" style="font-size:14px;">End time</label>
												<div class="col-sm-6">
													<div class="form-group row">
														<input style="height: 30px;" id="stepExample2" placeholder="End Time" class="time" />
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<button type="button" id="submitId" onclick="getDetailsForVehicle(this.id)"
													class="btn btn-primary"
													style="width: 100%;height:30px; border-radius: 5px 5px 5px 5px;">
													View</button>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<button type="button" id="playBackId" onclick="getDetailsForVehicle(this.id)" class="btn btn-success"
													style="width: 100%; height:30px; border-radius: 5px 5px 5px 5px;">
													PlayBack</button>
											</div>
										</div>
										<!-- <div class="col-sm-12">
											<div class="form-group row">
												<button type="button" id="pauseId" onclick="pausePlayBackClick()" class="btn btn-success"
													style="width: 100%; height:30px; border-radius: 5px 5px 5px 5px;display:none;">
													Pause</button>
												<button type="button" id="resumeId" onclick="resumePlayBackClick()" class="btn btn-success"
													style="width: 100%; height:30px; border-radius: 5px 5px 5px 5px;display:none;">
													Resume</button>
											</div>
										</div> -->
										<!-- <div class="col-sm-12">
											<div class="form-group row">
												<button type="button" id="canclePlayBackId" onclick="cancelPlayBack()" class="btn btn-success"
														style="width: 100%; height:30px; border-radius: 5px 5px 5px 5px;display:none;">
														Stop</button>
											</div>
										</div> -->
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12 pad-00">
					<div class="col-md-12 pad-00">
						<button type="button" id="pauseId" onclick="pausePlayBackClick()" class=" sto" style="display:none">Pause</button>
						<button type="button" id="startId" onclick="playBackClick()" class=" sto" style="display:none">Start</button>
						<button type="button" id="resumeId" onclick="resumePlayBackClick()" class=" sto" style="display:none" >Resume</button>
						<button type="button" id="canclePlayBackId" onclick="cancelPlayBack()" class=" res" style="display:none" >Stop</button>
						<button class="btn btn-primary" type="button"
							onclick="viewSelectVehicle()"
							style="position: absolute; padding: 4px 0px; top: 9px; right: 115px; box-shadow: 3px 3px 9px 3px #807d5c; background-color: #fff; width: 30px; height: 30px; z-index: 1000;">
							<i class="fa fa-search" style="color: #000;"></i>
						</button>
						<div id="map"
							style="width: 100%; height: 87vh !important; overflow: visible;"></div>
						<div id="wrapper">
							<div id="over_map">
								<table class="x-auto-88">
									<tbody>
										<tr>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/starttag.png"
												class="gwt-Image"></td>
											<td>
												<div>Start</div>
											</td>
										</tr>
										<tr>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/idletag.png"
												class="gwt-Image"></td>
											<td>
												<div>Idle</div>
											</td>
										</tr>
										<tr>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/stoptag.png"
												class="gwt-Image"></td>
											<td>
												<div>End</div>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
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
		src="${pageContext.request.contextPath}/resources/resources/js/jquery-ui.js"></script>
	<script type="text/javascript" src="${pageContext.request.contextPath}/resources/resources/js/jquery.timepicker.js"></script>
	<script
		src="http://maps.google.com/maps?file=api&amp;v=2&amp;sensor=false&amp;key=AIzaSyC3CtQDjwYnSrh_4wNfYbPaM4syRrC93FM"
		type="text/javascript"></script>
	<script
		src="https://maps.googleapis.com/maps/api/js?libraries=geometry&amp;key=AIzaSyC3CtQDjwYnSrh_4wNfYbPaM4syRrC93FM"></script>

	<script type="text/javascript">
		function viewSelectVehicle(){
			$("#myModal").modal('show');
		}	
		jQuery.curCSS = function(element, prop, val) {
			return jQuery(element).css(prop, val);
		};
		var markers = [];
		var snappedCoordinates = [];
		var directionsService;
		var directionsRenderer;
		var map;
		var tempParts = [];
		var markerObj1 = new google.maps.Marker();
		var stopPlayBack = false;
		var pausePlayBack = false;
		var countParts = 0;
		
		var infowindow = new google.maps.InfoWindow();
		
		$(document).ready(function() {

			map = new google.maps.Map(document.getElementById('map'), {
				zoom : 7,
				center : {
					lat : 13.082680,
					lng : 80.270718
				},
				mapTypeId : google.maps.MapTypeId.ROADMAP,
				mapTypeControl: true,
    	        mapTypeControlOptions: {
    	            style: google.maps.MapTypeControlStyle.VERTICAL_BAR,
    	            position: google.maps.ControlPosition.TOP_RIGHT
    	        }
			});
			directionsService = new google.maps.DirectionsService();
			directionsRenderer = new google.maps.DirectionsRenderer();
			$("#startdate").datepicker().datepicker({
				dateFormat : 'YYYY-MM-DDTHH:mm:ss.sssZ'
			}).datepicker("setDate", new Date());
			
			$("#enddate").datepicker().datepicker({
				dateFormat : 'YYYY-MM-DDTHH:mm:ss.sssZ'
			}).datepicker("setDate", new Date());
			
			$(function() {
				$('#stepExample1').timepicker({ 'timeFormat': 'H:i:s' });
				$('#stepExample2').timepicker({ 'timeFormat': 'H:i:s' });
			});
			document.getElementById("stepExample1").defaultValue = "00:00:00";
		    document.getElementById("stepExample2").defaultValue = "23:30:00";
			showGroupList();
			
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
	    				console.log(response);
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
				getDetailsForVehicle("submitId");
			}
			else{
				$("#myModal").modal('show');
			}
		});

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
					showSelectedSubGroup(response, "#selectSubGroup", "Select Subgroup");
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
		
		function calculateAndDisplayRoute(multipleDeviceResponse,buttonId) {
			clearMarkers();
			clear();
			var count = multipleDeviceResponse.length;
			for (var i = 0; i < count; i++) {
				calculateAndDisplayRoute1(multipleDeviceResponse[i],buttonId);
			}
		}

		function calculateAndDisplayRoute1(multipleDeviceResponse,buttonId) {
			var responseData = multipleDeviceResponse;
			if (responseData.length > 0) {
				var start = 0;
				var end = responseData.length - 1;
				var startLatLng = new google.maps.LatLng(
						parseFloat(responseData[0][5]),
						parseFloat(responseData[0][6]));
				var startMarker = new google.maps.Marker({
					position : startLatLng,
					icon : 'resources/resources/images/startflag.png',
					map : map
				});
				map.setCenter(startLatLng);
				markers.push(startMarker);
				infoTagFunction(responseData, start, startMarker,"Start Time");
				var endLatLng = new google.maps.LatLng(
						parseFloat(responseData[end][5]),
						parseFloat(responseData[end][6]));
				var endMarker = new google.maps.Marker({
					position : endLatLng,
					icon : 'resources/resources/images/endflag.png',
					map : map
				});
				markers.push(endMarker);
				infoTagFunction(responseData, end, endMarker,"End Time");
				var parts = [];
				var coordinatesValues = [];
				var date = new Date(responseData[0][8]).toLocaleDateString();
				var date1 = responseData[0][8];
				for (var i = 0; i < responseData.length; i++) {
					var jsonData = {};
					jsonData["lat"] = parseFloat(responseData[i][5]);
					jsonData["lng"] = parseFloat(responseData[i][6]);

					var markerObj = new google.maps.LatLng(
							parseFloat(responseData[i][5]),
							parseFloat(responseData[i][6]));
					coordinatesValues.push(markerObj);

					if (date != new Date(responseData[i][8])
							.toLocaleDateString()) {
						var dateMarker = new google.maps.Marker({
							position : markerObj,
							icon : 'resources/resources/images/calendar.png',
							map : map
						});
						markers.push(dateMarker);
						dateInfoTag(dateMarker, new Date(responseData[i][8])
								.toLocaleDateString());
						date = new Date(responseData[i][8])
								.toLocaleDateString();
						date1 = responseData[i][8];
					} else {
						var dateString = new Date(responseData[i][8]);
						var dateString1 = new Date(date1);
						var minutes = (dateString.getTime() - dateString1
								.getTime())
								/ (1000 * 60);
						var hours = (dateString.getTime() - dateString1
								.getTime())
								/ (1000 * 60 * 60);
						if (Math.floor(hours) > 0) {
							var timeMarker = new google.maps.Marker({
								position : markerObj,
								icon : 'resources/resources/images/stop.png',
								map : map
							});
							markers.push(timeMarker);
							timeInfoTag(timeMarker,
									Math.floor(hours)
											+ " hrs "
											+ (Math.floor(minutes) - (Math
													.floor(hours) * 60))
											+ " minute",dateString1,dateString);
						} else if (Math.floor(minutes) > 0) {
							var timeMarker = new google.maps.Marker({
								position : markerObj,
								icon : 'resources/resources/images/stop.png',
								map : map
							});
							markers.push(timeMarker);
							timeInfoTag(timeMarker, Math.floor(minutes)
									+ " minute",dateString1,dateString);
						}
						date1 = responseData[i][8];
					}
				}

				for (var i = 0, parts = [], max = 25 - 1; i < coordinatesValues.length; i = i
						+ max)
					parts.push(coordinatesValues.slice(i, i + max + 1));

				// Send requests to service to get route (for stations count <= 25 only one request will be sent)
				
				for (var i = 0; i < parts.length; i++) {
					var waypts = [];
					for (var j = 1; j < parts[i].length - 1; j++) {
						/* if(j%5 ==0){ */
							waypts.push({
								location : parts[i][j],
								stopover : true
							});
						/* } */
					}
					requestingDirectionService(waypts, parts, i,
							coordinatesValues);
				}
				tempParts = parts;
				if(buttonId == "playBackId"){
					playBackClick();
				}
			}
		}
		
		function playBackClick(){
			countParts = 0;
			testVehicle(tempParts,markerObj1);
			document.getElementById("pauseId").style.display = "block";
			document.getElementById("startId").style.display = "none";
			document.getElementById("canclePlayBackId").style.display = "block";
		}
		
		function pausePlayBackClick(){
			pausePlayBack = true;
			document.getElementById("pauseId").style.display = "none";
			document.getElementById("resumeId").style.display = "block";
		}
		
		function resumePlayBackClick(){
			document.getElementById("resumeId").style.display = "none";
			document.getElementById("pauseId").style.display = "block";
			testVehicle(tempParts,markerObj1);
		}
		
		function cancelPlayBack(){
			stopPlayBack = true;
			countParts = 0;
			document.getElementById("canclePlayBackId").style.display = "none";
			document.getElementById("pauseId").style.display = "none";
			document.getElementById("resumeId").style.display = "none";
			document.getElementById("startId").style.display = "block";
		}
		
		function testVehicle(parts,markerObj){
			var waypts = [];
			for (var j = 1; j < parts[countParts].length - 1; j++) {
				/* if(j%5 ==0){ */
					waypts.push({
						location : parts[countParts][j],
						stopover : true
					});
				/* } */
			}
			runVehicle(waypts, parts, markerObj);
		}
		
		function requestingDirectionService(waypts, parts, i,
				coordinatesValues) {
			directionsService
					.route(
							{
								origin : parts[i][0],
								destination : parts[i][parts[i].length - 1],
								waypoints : waypts,
								optimizeWaypoints : false,
								travelMode : 'WALKING'
							},
							function(response, status) {
								if (status == 'OK') {
									directionsRenderer = new google.maps.DirectionsRenderer(
											{
												preserveViewport : true,
												suppressMarkers : true,
												polylineOptions : {
													strokeColor : "#008000",
													strokeOpacity : 0.8,
													strokeWeight : 6,
												}
											});

									directionsRenderer.setMap(map);
									directionsRenderer.setDirections(response);
									showSteps(response, coordinatesValues);
								} else if (status === google.maps.GeocoderStatus.OVER_QUERY_LIMIT) {
									setTimeout(function() {
										requestingDirectionService(waypts,
												parts, i, coordinatesValues);
									}, 2000);
								} else {
									console
											.log('Directions request failed due to '
													+ status);
								}
							});
		}
		
		function runVehicle(waypts, parts, markerObj){
			 polyline = new google.maps.Polyline({
				    path: [],
				    strokeWeight: 0
				  });
				  poly2 = new google.maps.Polyline({
				    path: [],
				    strokeWeight: 0
				  });
				 
				  var travelMode = google.maps.DirectionsTravelMode.WALKING;
	
				  var request = {
						  origin : parts[countParts][0],
							destination : parts[countParts][parts[countParts].length - 1],
							waypoints : waypts,
							optimizeWaypoints : false,
				    travelMode: travelMode
				  };
			 directionsServiceObj = new google.maps.DirectionsService();
			 directionsServiceObj.route(request, function(response, status) {
			    if (status == google.maps.DirectionsStatus.OK) {
	
			      var bounds = new google.maps.LatLngBounds();
			      var route = response.routes[0];
			      startLocation = new Object();
			      endLocation = new Object();
	
			      // For each route, display summary information.
			      var path = response.routes[0].overview_path;
			      var legs = response.routes[0].legs;
			     
			      for (i = 0; i < legs.length; i++) {
			        if (i === 0) {
			          startLocation.latlng = legs[i].start_location;
			          startLocation.address = legs[i].start_address;
			        }
			        endLocation.latlng = legs[i].end_location;
			        endLocation.address = legs[i].end_address; 
			        var steps = legs[i].steps;
			        for (j = 0; j < steps.length; j++) {
			          var nextSegment = steps[j].path;
			          for (k = 0; k < nextSegment.length; k++) {
			            polyline.getPath().push(nextSegment[k]);
			          }
			        }
			      }
			      startAnimation(markerObj,polyline,poly2,waypts, parts); 
			    }
			    else if (status === google.maps.GeocoderStatus.OVER_QUERY_LIMIT) {
					setTimeout(function() {
						runVehicle(waypts, parts, markerObj);
					}, 2000);
				} 
			    else{
			    	console.log(status);
			    }
			  });
		}
		
		
		function dateInfoTag(dateMarker, date) {
			google.maps.event.addListener(dateMarker, 'mouseover', function() {
				infowindow
						.setContent('<div><strong>' + "On Travel "
								+ '</strong><br>' + 'Date: ' + date + '<br>'
								+ '</div>');
				infowindow.open(map, dateMarker);
			});
		}

		function timeInfoTag(dateMarker, time,dateString1,dateString) {
			var h11 = (dateString1.getHours()<10?'0':'') + dateString1.getHours();
		    var m11 = (dateString1.getMinutes()<10?'0':'') + dateString1.getMinutes();
		    var h21 = (dateString.getHours()<10?'0':'') + dateString.getHours();
		    var m21 = (dateString.getMinutes()<10?'0':'') + dateString.getMinutes();
			google.maps.event.addListener(dateMarker, 'mouseover', function() {
				infowindow.setContent('<div><strong style="font-size: 14px;" >' + "Stopped for "
						+ '<br>' + '' + time + '<br>(' +h11+':'+m11+' - '+h21+':'+m21+')</strong></div>');
				infowindow.open(map, dateMarker);
			});
		}

		function infoTagFunction(response, count, marker,test) {
			var deviceId = response[count][1];
			var vehicleNumber = response[count][1];
			var vehicleId = 0;
			var employeeName = "NA";
			var tagInfo = "<table style='width:200px;font-weight: bold;color:black;' >";
			$.ajax({
				url : "getDeviceMappingForDeviceId",
				data : "deviceId=" + deviceId,
				async : false,
				success : function(response) {
					deviceId = response.device.deviceType;
					vehicleNumber = response.vehicle.vehicleNumber;
					vehicleId = response.vehicle.id;
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
			$.ajax({
				url : "getVehicleMappingForVehicleId",
				data : "vehicleId=" + vehicleId,
				async : false,
				success : function(response) {
					employeeName = response.employee.employeeName;
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});

			var dateString = new Date(response[count][8]).toLocaleDateString();
			var timeString = new Date(response[count][8]).toLocaleTimeString();

			var groupName = "";
			var subGroupName = "";
			 
			$.ajax({
				url : "getSubGroup",
				data : "vehicleId="+vehicleId,
				async : false,
				success : function(response) {
					console.log(response);
					subGroupName = response.subGroupName;
					groupName = response.group.groupName;
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
			
			tagInfo += "<tr width='100%'><td width='45%'>Group</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ groupName + "</td></tr>";
			
			tagInfo += "<tr width='100%'><td width='45%'>Subgroup</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ subGroupName + "</td></tr>";
			tagInfo += "<tr><td>Speed</td><td>&nbsp;:&nbsp;</td><td>"
					+ response[count][7] + " km</td></tr>";
			tagInfo += "<tr><td>Vehicle&nbsp;Number</td><td>&nbsp;:&nbsp;</td><td>"
					+ vehicleNumber + "</td></tr>";
			tagInfo += "<tr><td>Employee</td><td>&nbsp;:&nbsp;</td><td>"
					+ employeeName + "</td></tr>";
			tagInfo += "<tr><td>Latitude</td><td>&nbsp;:&nbsp;</td><td>"
					+ response[count][5] + "</td></tr>";
			tagInfo += "<tr><td>Longitude</td><td>&nbsp;:&nbsp;</td><td>"
					+ response[count][6] + "</td></tr>";
					tagInfo += "<tr width='100%'><td width='45%'>"+test+"</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
						+ dateString+ " " + timeString + "</td></tr>";
			tagInfo += "</table>";

			google.maps.event.addListener(marker, 'click', (function(marker,
					count) {
				return function() {
					infowindow.setContent(tagInfo);
					infowindow.open(map, marker);
				}
			})(marker, count));
			
			google.maps.event.addListener(marker, 'mouseover', (function(marker,
					count) {
				return function() {
					infowindow.setContent(tagInfo);
					infowindow.open(map, marker);
				}
			})(marker, count));
			
			/*  google.maps.event.addListener(marker, 'mouseout', function(){
		          infowindow.close();
		       }); */
		  
		}

		function showSteps(directionResult, markerObject) {
			var route = directionResult.routes[0];
			for (var l = 0; l < route.legs.length; l++) {
				  if (l % 13 == 0) { 
					var leg = route.legs[l];
					for (var i = 0; i < leg.steps.length; ++i) {
						var step = leg.steps[i];
						var first = step.start_point;
						var last = step.end_point;

						var dir = ((Math.atan2(last.lng() - first.lng(), last
								.lat()
								- first.lat()) * 180) / Math.PI) + 360;
						var ico = ((dir - (dir % 3)) % 120);

						var marker = new google.maps.Marker({
							position : first,
							icon : new google.maps.MarkerImage(
									'http://maps.google.com/mapfiles/dir_'
											+ ico + '.png',
									new google.maps.Size(24, 24),
									new google.maps.Point(0, 0),
									new google.maps.Point(12, 12))
						});
						markers.push(marker);
						marker.setMap(map);
					}
				 } 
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

		function showGroupList() {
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

		function groupList(response) {
			var fieldId = $("#groupList");
			fieldId.empty();
			fieldId
					.append($('<option></option>').val("0")
							.html("Select Group"));
			if (response != undefined && response.length > 0) {
				$.each(response, function(i) {
					var object = response[i];
					fieldId.append($('<option></option>').val(object.id).html(
							object.groupName));
				});
			}
		}

		function showVehiclesList() {
			$.ajax({
				url : "getVehiclelist",
				async : false,
				success : function(response) {
					vehiclesList(response);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}

		function vehiclesList(response) {
			var fieldId = $("#vehiclesList");
			fieldId.empty();
			fieldId.append($('<option></option>').val("0").html(
					"Select Vehicle"));

			if (response != undefined && response.length > 0) {
				$.each(response, function(i) {
					var object = response[i];
					fieldId.append($('<option></option>').val(object.id).html(
							object.vehicleCode+"-"+object.vehicleNumber.toUpperCase()));
				});
			}
		}

		function vehiclesListAppend(response) {
			var fieldId = $("#vehiclesList");
			fieldId.empty();
			fieldId.append($('<option></option>').val("0").html(
					"Select Vehicle"));
			if (response != undefined && response.length > 0) {
				$.each(response, function(i) {
					var object = response[i].vehicle;
					fieldId.append($('<option></option>').val(object.id).html(
							object.vehicleCode+"-"+object.vehicleNumber.toUpperCase()));
				});
			}
		}

		function getDetailsForVehicle(buttonId) {
			var selectGroup = $("#selectGroup").val();
			var selectSubGroup = $("#selectSubGroup").val();
			var vehicleId = $("#vehiclesList").val();
			if($("#selectGroup").val() == 0){
				displayMessage("Group must be selected");
				return false;
			}
			if($("#selectSubGroup").val() == 0){
				displayMessage("Sub Group must be selected");
				return false;
			}
			if ($("#vehiclesList").val() == 0) {
				displayMessage("Please select vehicle");
				return false;
			}
			$("#myModal").modal('hide');
			getLocationForVehicle(buttonId);
		}

		function getLocationForVehicle(buttonId) {
			var vehicleId = $("#vehiclesList").val();
			var fromDate = $("#startdate").val();
			var toDate = fromDate;
			var startTime = $("#stepExample1").val();
			var endTime = $("#stepExample2").val();
			fromDate = fromDate+" "+startTime;
			toDate = toDate+" "+endTime;
			
			if(startTime == "" || startTime == undefined ){
				alert("Please select Start Time");
				return false;
			}
			if(endTime == "" || endTime == undefined ){
				alert("Please select End Time");
				return false;
			}
			
			if(document.getElementById("canclePlayBackId").style.display == "block"){
				stopPlayBack = true;
			}
			countParts = 0;
			tempParts = [];
			
			document.getElementById("canclePlayBackId").style.display = "none";
			document.getElementById("resumeId").style.display = "none";
			document.getElementById("pauseId").style.display = "none";
			document.getElementById("startId").style.display = "none";
			
			$.ajax({
				url : "getTraceDetailsForVehicle",
				data : "vehicleId=" + vehicleId + "&fromDate=" + fromDate
						+ "&toDate=" + toDate,
				async : false,
				success : function(response) {
					calculateAndDisplayRoute(response,buttonId);
				},
				error : function(response) {
					displayMessage("Error" + response);
				},
				method : "GET"
			});
		}

		$("#selectSubGroup").change(function() {
			var groupId = $("#selectSubGroup").val();
			if (groupId == 0) {
				$("#vehiclesList").empty(); 
				$("#vehiclesList").append($('<option></option>').val("0").html("Select Vehicle"));
			} else {
				getVehicleForGroup(groupId);
			}
		});

		function getVehicleForGroup(groupId) {
			$.ajax({
				url : "getGroupMappingListForGroupId",
				data : "groupId=" + groupId,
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

		function clear() {
			map = new google.maps.Map(document.getElementById('map'), {
				zoom : 16,
				center : {
					lat : 13.082680,
					lng : 80.270718
				},
				mapTypeId : google.maps.MapTypeId.ROADMAP,
				mapTypeControl: true,
    	        mapTypeControlOptions: {
    	            style: google.maps.MapTypeControlStyle.VERTICAL_BAR,
    	            position: google.maps.ControlPosition.TOP_RIGHT
    	        }
			});
		}
		
		var step = 10; // 5; // metres
		var tick = 50; // milliseconds
		var eol;
		var k = 0;
		var stepnum = 10;
		var speed = "";
		var lastVertex = 1;

		//=============== animation functions ======================
		function updatePoly(d,polylineObj,poly2Obj) {
		  // Spawn a new polyline every 20 vertices, because updating a 100-vertex poly is too slow
		  if (poly2Obj.getPath().getLength() > 20) {
			  poly2Obj = new google.maps.Polyline([polylineObj.getPath().getAt(lastVertex - 1)]);
		    // map.addOverlay(poly2)
		  }

		  if (polylineObj.GetIndexAtDistance(d) < lastVertex + 2) {
		    if (poly2Obj.getPath().getLength() > 1) {
		    	poly2Obj.getPath().removeAt(poly2Obj.getPath().getLength() - 1);
		    }
		    poly2Obj.getPath().insertAt(poly2Obj.getPath().getLength(), polylineObj.GetPointAtDistance(d));
		  } else {
			  poly2Obj.getPath().insertAt(poly2Obj.getPath().getLength(), endLocation.latlng);
		  }
		}

		function animate(d,markerObj,polylineObj,poly2Obj,waypts, parts) {
		  console.log(pausePlayBack);

		  if(stopPlayBack){
			 stopPlayBack = false;
			 markerObj.setMap(null);
			 document.getElementById("canclePlayBackId").style.display = "none";
	    	 document.getElementById("pauseId").style.display = "none";
			 document.getElementById("resumeId").style.display = "none";
			 return;
		  }
		  if(pausePlayBack){
			 pausePlayBack = false;
			 document.getElementById("pauseId").style.display = "none";
			 document.getElementById("resumeId").style.display = "block";
			 return;
		  }
		  if (d > eol) { 
		     map.panTo(endLocation.latlng); 
		     markerObj.setPosition(endLocation.latlng); 
		     countParts = countParts+1;
		     if(countParts < parts.length){
		    	 testVehicle(parts,markerObj);
		    	 return;
		     }
		     else{
		    	 document.getElementById("canclePlayBackId").style.display = "none";
		    	 document.getElementById("pauseId").style.display = "none";
				 document.getElementById("resumeId").style.display = "none";
				 document.getElementById("startId").style.display = "block";
				 return;
		     }
		  }  
		   
		  var p = polylineObj.GetPointAtDistance(d);
		  map.panTo(p); 
		  var lastPosn = markerObj.getPosition();
		  markerObj.setPosition(p);
		  var heading = google.maps.geometry.spherical.computeHeading(lastPosn, p);
		  icon.rotation = heading;
		  markerObj.setIcon(icon);
		  updatePoly(d,polylineObj,poly2Obj);
		  timerHandle = setTimeout(function(){ animate((d + step),markerObj,polylineObj,poly2Obj,waypts, parts); }, tick);
		}

		function startAnimation(markerObj,polylineObj,poly2Obj,waypts, parts) {
		  eol = polylineObj.Distance();
		  map.setCenter(polyline.getPath().getAt(0)); 
		  markerObj.setPosition(polylineObj.getPath().getAt(0));
		  markerObj.setIcon(icon);
		  markerObj.setMap(map);
		  
		  poly2Obj = new google.maps.Polyline({
		    path: [polylineObj.getPath().getAt(0)],
		    strokeWeight: 0
		  });
		  // map.addOverlay(poly2Obj);
		  
		  setTimeout(function(){ animate(1,markerObj,polylineObj,poly2Obj,waypts, parts); }, 100);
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
		  fillColor: '#404040',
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
</body>
</html>
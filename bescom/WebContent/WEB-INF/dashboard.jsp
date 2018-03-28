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
<link rel="stylesheet"
		href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap-theme.min.css">
<title>PIGEON - Home</title>
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<!-- Bootstrap -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap.min.css"
	rel="stylesheet">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
	rel="stylesheet">
<!--fontawesome icon show in firefox-->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.css"
	rel="stylesheet">
<!-- NProgress -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/nprogress/nprogress.css"
	rel="stylesheet">
<!-- iCheck -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/iCheck/skins/flat/green.css"
	rel="stylesheet">
<!-- Custom Theme Style -->
<link
	href="${pageContext.request.contextPath}/resources/resources/build/css/custom.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/style1.css"
	rel="stylesheet">
<style>
.alert {
			    padding: 20px;
			    background-color: #f44336;
			    color: white;
			    opacity: 1;
			    transition: opacity 0.6s;
			    margin-bottom: 15px;
			    width:300px;
			    float:right;
      			}
		      .closebtn {
		    margin-left: 15px;
		    color: white;
		    font-weight: bold;
		    float: right;
		    font-size: 22px;
		    line-height: 20px;
		    cursor: pointer;
		    transition: 0.3s;
				}

.closebtn:hover {
    color: black;
}
.gmnoprint {
	display: none !important;
}

.gm-style-cc {
	display: none !important;
}

.gm-style img {
	display:
}

.onoffswitch {
	position: relative;
	width: 64px;
	-webkit-user-select: none;
	-moz-user-select: none;
	-ms-user-select: none;
}

.onoffswitch-checkbox {
	display: none;
}

.onoffswitch-label {
	display: block;
	overflow: hidden;
	cursor: pointer;
	border: 2px solid #999999;
	border-radius: 6px;
}

.onoffswitch-inner {
	display: block;
	width: 200%;
	margin-left: -100%;
	transition: margin 0.3s ease-in 0s;
}

.onoffswitch-inner:before, .onoffswitch-inner:after {
	display: block;
	float: left;
	width: 50%;
	height: 19px;
	padding: 0;
	line-height: 19px;
	font-size: 14px;
	color: white;
	font-family: Trebuchet, Arial, sans-serif;
	font-weight: bold;
	box-sizing: border-box;
}

.onoffswitch-inner:before {
	content: "ON";
	padding-left: 10px;
	background-color: #139E26;
	color: #FFFFFF;
}

.onoffswitch-inner:after {
	content: "OFF";
	padding-right: 10px;
	background-color: #EB1A1A;
	color: #FFFFFF;
	text-align: right;
}

.onoffswitch-switch {
	display: block;
	width: 15px;
	margin: 4px;
	background: #FFFFFF;
	position: absolute;
	top: 0;
	bottom: 0;
	right: 39px;
	border: 2px solid #999999;
	border-radius: 6px;
	transition: all 0.3s ease-in 0s;
}

.onoffswitch-checkbox:checked+.onoffswitch-label .onoffswitch-inner {
	margin-left: 0;
}

.onoffswitch-checkbox:checked+.onoffswitch-label .onoffswitch-switch {
	right: 0px;
}
</style>
</head>

<body style="overflow-x: hidden;">
	<div class="container body">
		<div class="main_container">
			
			<div class="row">
				<div id="alerts" style=border:"0" ></div>
				<div id="map" style="width: 100%;height:100vh !important;overflow:visible;"></div>
			</div>
		
			<div class="dock" id="dock2">                
            	<div class="dock-container2">
            		<a class="dock-item2" href="${pageContext.request.contextPath}/dashboard"><span>Home</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/home.png" alt="rss" /></a> 
              		<a class="dock-item2" href="javascript:viewDashboard()"><span>Dashboard</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/dashboard.png" alt="links" /></a> 
              		<a class="dock-item2" href="${pageContext.request.contextPath}/track"><span>Track</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/track.png" alt="rss" /></a> 
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/trace"><span>Trace</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/trace.png" alt="rss" /></a>  
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/boundary"><span>Boundary</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/boundary.png" alt="rss" /></a>             
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/master"><span>Master</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/master.png" alt="calendar" /></a> 
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/mapping"><span>Mapping</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/mapping.png" alt="links" /></a> 
              		<a class="dock-item2" href="javascript:logout()"><span>Logout</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/logout.png" alt="links" /></a> 
              	</div>
            </div>
			
			<%-- <div id="menuId" class="row menuBG" 
				style="position: absolute; width: 100%;
				margin-bottom: 0px;margin-left: 0px; padding: 8px 0 4px 0;">
				<div class="col-md-3" style="padding: 5px 0 0 20px;">
					<a href="javascript:viewOurWebsite()" > <img
						src="${pageContext.request.contextPath}/resources/resources/images/logo.png" alt="">
					</a>
				</div>
				<div class="col-md-3">
				</div>
				<div class="col-md-3">
				</div>
				<div class="col-md-3">
					<ul style="float: right; list-style-type: none;padding:10px 0 0 0;">
						<li class="dropup"><a href="javascript:;"
							class="user-profile dropdown-toggle" data-toggle="dropdown"
							aria-expanded="true"> <span
								style="color: #fff;font-size:16px;">${userName}&nbsp;&nbsp;</span> <span style="color: #fff;" class=" fa fa-bars"></span>
						</a>
							<ul class="dropdown-menu dropdown-usermenu pull-right">
								<li><a href="${pageContext.request.contextPath}/dashboard"><i class="fa fa-home"></i>&nbsp;&nbsp;Home</a></li>
								<li><a href="javascript:viewDashboard()"><i class="fa fa-dashboard"></i>&nbsp;&nbsp;Dashboard</a></li>
								<li><a href="${pageContext.request.contextPath}/track"><i class="fa fa-road"></i>&nbsp;&nbsp;Track</a></li>
								<li><a href="${pageContext.request.contextPath}/trace"><i class="fa fa-search"></i>&nbsp;&nbsp;Trace</a></li>
								<li><a href="${pageContext.request.contextPath}/master"><i class="fa fa-archive"></i>&nbsp;Masters </a> 
								</li>
								<li><a href="${pageContext.request.contextPath}/mapping"><i class="fa fa-compress"></i>&nbsp;&nbsp;Mapping </a> 
								</li>
								<li><a href="javascript:logout()"><i
										class="fa fa-sign-out"></i>&nbsp;&nbsp;Logout</a></li>
							</ul></li>
					</ul>
				</div>
			</div> --%>
		</div>
	</div>

	<!-- jQuery -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/jquery/dist/jquery.min.js"></script>
	<!-- Bootstrap -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/js/bootstrap.min.js"></script>
	<!-- FastClick -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/fastclick/lib/fastclick.js"></script>
	<!-- NProgress -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/nprogress/nprogress.js"></script>
	<!-- iCheck -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/iCheck/icheck.min.js"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/common.js"></script>
	
	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/menu/interface.js"></script>
	
	<script
		src="http://maps.google.com/maps/api/js?key=AIzaSyBdTxcjTX9XQz_IXj-Qb3SOtugVTidfBmk"
		type="text/javascript"></script>

	<script type="text/javascript">
		var map;
		var markers = [];
		var myVar;
		
		$(window).bind('resize', function(event) {
			/* var clientHeight = document.getElementById('dock2').clientHeight;
            var x = (window.innerHeight-clientHeight) + "px";
            document.getElementById("map").style.height = x; */
		});
		$(document).ready(function() {
			$('#dock2').Fisheye(
					{
						maxWidth: 80,
						items: 'a',
						itemsText: 'span',
						container: '.dock-container2',
						itemWidth: 60,
						proximity: 100,
						alignment : 'left',
						valign: 'bottom',
						halign : 'center'
					}
			);
			getAlerts();
			setInterval(getAlerts,  20000);
			/* var clientHeight = document.getElementById('dock2').clientHeight;
            var x = (window.innerHeight-clientHeight) + "px";
            document.getElementById("map").style.height = x; */
            /* map = new google.maps.Map(document.getElementById('map'), {
    			zoom : 12,
    			center : new google.maps.LatLng(13.067439, 80.237617),
    			mapTypeId : google.maps.MapTypeId.HYBRID
    		}); */
    		
    		
    		/* map = new google.maps.Map(document.getElementById('map'), {
    	          center: {lat: 13.0347043, lng: 80.208199},
    	          zoom: 16,
    	          styles: [
    	            {elementType: 'geometry', stylers: [{color: '#242f3e'}]},
    	            {elementType: 'labels.text.stroke', stylers: [{color: '#242f3e'}]},
    	            {elementType: 'labels.text.fill', stylers: [{color: '#746855'}]},
    	            {
    	              featureType: 'administrative.locality',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#d59563'}]
    	            },
    	            {
    	              featureType: 'poi',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#d59563'}]
    	            },
    	            {
    	              featureType: 'poi.park',
    	              elementType: 'geometry',
    	              stylers: [{color: '#263c3f'}]
    	            },
    	            {
    	              featureType: 'poi.park',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#6b9a76'}]
    	            },
    	            {
    	              featureType: 'road',
    	              elementType: 'geometry',
    	              stylers: [{color: '#38414e'}]
    	            },
    	            {
    	              featureType: 'road',
    	              elementType: 'geometry.stroke',
    	              stylers: [{color: '#212a37'}]
    	            },
    	            {
    	              featureType: 'road',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#9ca5b3'}]
    	            },
    	            {
    	              featureType: 'road.highway',
    	              elementType: 'geometry',
    	              stylers: [{color: '#746855'}]
    	            },
    	            {
    	              featureType: 'road.highway',
    	              elementType: 'geometry.stroke',
    	              stylers: [{color: '#1f2835'}]
    	            },
    	            {
    	              featureType: 'road.highway',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#f3d19c'}]
    	            },
    	            {
    	              featureType: 'transit',
    	              elementType: 'geometry',
    	              stylers: [{color: '#2f3948'}]
    	            },
    	            {
    	              featureType: 'transit.station',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#d59563'}]
    	            },
    	            {
    	              featureType: 'water',
    	              elementType: 'geometry',
    	              stylers: [{color: '#17263c'}]
    	            },
    	            {
    	              featureType: 'water',
    	              elementType: 'labels.text.fill',
    	              stylers: [{color: '#515c6d'}]
    	            },
    	            {
    	              featureType: 'water',
    	              elementType: 'labels.text.stroke',
    	              stylers: [{color: '#17263c'}]
    	            }
    	          ]
    	        }); */
    	        
    	        
    	        map = new google.maps.Map(document.getElementById('map'), {
    	            center: {lat: 13.0347043, lng: 80.208199},
    	            zoom: 16,
    	            styles: [
    	              {elementType: 'geometry', stylers: [{color: '#242f3e'}]},
    	              {elementType: 'labels.text.stroke', stylers: [{color: '#000000'}]},
    	              {elementType: 'labels.text.fill', stylers: [{color: '#FFFFFF'}]},
    	              {
    	                featureType: 'administrative.locality',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#FFFFFF'}]
    	              },
    	              {
    	                featureType: 'poi',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#d59563'}]
    	              },
    	              {
    	                featureType: 'poi.park',
    	                elementType: 'geometry',
    	                stylers: [{color: '#263c3f'}]
    	              },
    	              {
    	                featureType: 'poi.park',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#6b9a76'}]
    	              },
    	              {
    	                featureType: 'road',
    	                elementType: 'geometry',
    	                stylers: [{color: '#38414e'}]
    	              },
    	              {
    	                featureType: 'road',
    	                elementType: 'geometry.stroke',
    	                stylers: [{color: '#000000'}]
    	              },
    	              {
    	                featureType: 'road',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#FFFFFF'}]
    	              },
    	              {
    	                featureType: 'road.highway',
    	                elementType: 'geometry',
    	                stylers: [{color: '#746855'}]
    	              },
    	              {
    	                featureType: 'road.highway',
    	                elementType: 'geometry.stroke',
    	                stylers: [{color: '#1f2835'}]
    	              },
    	              {
    	                featureType: 'road.highway',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#f3d19c'}]
    	              },
    	              {
    	                featureType: 'transit',
    	                elementType: 'geometry',
    	                stylers: [{color: '#2f3948'}]
    	              },
    	              {
    	                featureType: 'transit.station',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#d59563'}]
    	              },
    	              {
    	                featureType: 'water',
    	                elementType: 'geometry',
    	                stylers: [{color: '#257985'}]
    	              },
    	              {
    	                featureType: 'water',
    	                elementType: 'labels.text.fill',
    	                stylers: [{color: '#257985'}]
    	              },
    	              {
    	                featureType: 'water',
    	                elementType: 'labels.text.stroke',
    	                stylers: [{color: '#FFFFFF'}]
    	              }
    	            ]
    	          });
    		
    		
			getAllTrackDevices();
			myVar = setInterval(getAllTrackDevices, 10000);
		});
		
		function getAllTrackDevices(){
			$.ajax({
				url : "getTrackDetails",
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
		
		function deviceDetails(locations) {
			clearMarkers();
			for (var i = 0; i < locations.length; i++) {
				 infoTagFunction(locations, i);
			}
			setMapOnAll();
		}	
		
		function infoTagFunction(response, count) {
			
			var infowindow = new google.maps.InfoWindow();
			var marker = new google.maps.Marker({
				position : new google.maps.LatLng(response[count][5],
						response[count][6]),
				map : map
				
			});
			markers.push(marker);
		var deviceId = response[count][1];
		var vehicleNumber = response[count][1];
		var date = response[count][4];
		var vehicleId = 0;
		var employeeName = "NA";
		var tagInfo = "<table style='width:200px;'>";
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
		var date= new Date(response[count][10]).toLocaleDateString();
		tagInfo += "<tr><td>Device ID</td><td>&nbsp;:&nbsp;</td><td>"
				+ deviceId + "</td></tr>";
		tagInfo += "<tr><td>Speed</td><td>&nbsp;:&nbsp;</td><td>"
				+ response[count][7] + " km</td></tr>";
		tagInfo += "<tr><td>Vehicle&nbsp;Number</td><td>&nbsp;:&nbsp;</td><td>"
				+ vehicleNumber + "</td></tr>";
		tagInfo += "<tr><td>Employee</td><td>&nbsp;:&nbsp;</td><td>"
				+ employeeName + "</td></tr>";
		tagInfo += "<tr><td>Lattitude</td><td>&nbsp;:&nbsp;</td><td>"
				+ response[count][5] + "</td></tr>";
		tagInfo += "<tr><td>Longitude</td><td>&nbsp;:&nbsp;</td><td>"
				+ response[count][6] + "</td></tr>";
		tagInfo += "<tr><td>Date</td><td>&nbsp;:&nbsp;</td><td>"
				+ date + "</td></tr>";
		tagInfo += "</table>";

		google.maps.event.addListener(marker, 'click', (function(marker,
				count) {
			return function() {
				infowindow.setContent(tagInfo);
				infowindow.open(map, marker);
			}
		})(marker, count));
	}
		
		function setMapOnAll() {
			for (var i = 0; i < markers.length; i++) {
				markers[i].setMap(map);
			}
		}

		function clearMarkers() {
			console.log(markers.length);
			for (var i = 0; i < markers.length; i++) {
				markers[i].setMap(null);
			}
			markers = [];
		}
		 function getAlerts(){
	        	$.ajax({
	  				url : "getNotificationMessage",
	  			//  	data : "browserKey="+browserKey,
	      			async: false,
	      			success : function(response){
	      				createAlerts(response);
	      			},
	      			error : function(response) {
	      				console.log("Error"+response);
	      			},
	      			method : "GET"
	  			}); 
	        }
	        function createAlerts(responses){
	        	
	        	if(responses != undefined && responses.length > 0) {
	        	//	var json = JSON.parse(responses);
	            	/* $.each(responses, function(i) {
	            		 var response = responses[i]; */
	            		 var SmsContent = responses.notificationMessage;
	        		var smsAlerts='<div class="alert" id='+responses.id+'>'
	        		+'<span class="closebtn" >&times;</span>'
	 				+'<strong>'+SmsContent+ '</strong> '
	 				+'</div>';
	    		    $('#alerts').html('');
	        		document.getElementById("alerts").innerHTML += smsAlerts;
	            	//}); 
	            	 var close = document.getElementsByClassName("closebtn");
	                 var i;

	                 for (i = 0; i < close.length; i++) {
	                     close[i].onclick = function(){
	                         var div = this.parentElement;
	                         div.style.opacity = "0";
	                         setTimeout(function(){ div.style.display = "none"; }, 600);
	                     }
	                 }
	        	}
	        }
		
	</script>
</body>
</html>
var map;
var markers = [];
var myVar;
var myMap;

$(document).ready(function() {
	map = new google.maps.Map(document.getElementById('map'), {
		center : {
			lat : 13.0347043,
			lng : 80.208199
		},
		zoom : 7,
		mapTypeId : google.maps.MapTypeId.ROADMAP,
		mapTypeControl: true,
        mapTypeControlOptions: {
            style: google.maps.MapTypeControlStyle.VERTICAL_BAR,
            position: google.maps.ControlPosition.TOP_RIGHT
        }
	});
	$('#vehicleStatusCount').DataTable({
		searching : false, 
		"autoWidth" : true,
		destroy : true,
		info : false,
		paging : false
	});
	getAllDeviceDetails();
	getAllTrackDevices();
	myVar = setInterval(getAllTrackDevicesUpdate, 10000);
});

$(window).resize(function(){
	 var tmpHeight = $("#dy").height()-$('#vehicleStatusCount').height()-$(".header-fixed").height()-110;
	 $('#vehicleStatusInfo').height(tmpHeight);
});

function toggle(ele) {
	var checkboxes = document.getElementsByName("viewMarker");
	if (ele.checked) {
		for (var i = 0; i < checkboxes.length; i++) {
			checkboxes[i].checked = true;
		}
	} else {
		for (var i = 0; i < checkboxes.length; i++) {
			checkboxes[i].checked = false;
		}
	}
	clearInterval(myVar);
	clearMarkers();
	getAllTrackDevices();
	myVar = setInterval(getAllTrackDevicesUpdate, 10000);
}

function checkBoxClicked(ele) {
	if (!ele.checked) {
		document.getElementById("allOption").checked = false;
	}
	else{
		var allChecked = true;
		var checkboxes = document.getElementsByName("viewMarker");
		for (var i = 0; i < checkboxes.length; i++) {
			if (!checkboxes[i].checked) {
				allChecked = false;
			}
		}
		if(allChecked){
			document.getElementById("allOption").checked = true;
		}
	}
	clearInterval(myVar);
	clearMarkers();
	getAllTrackDevices();
	myVar = setInterval(getAllTrackDevicesUpdate, 10000);
}

function getAllTrackDevices() {
	$.ajax({
		url : "getTrackList1LatLong",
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

function getAllTrackDevicesUpdate() {
	$.ajax({
		url : "getTrackList1LatLong",
		async : false,
		success : function(response) {
			getVehicleStatusAndInfoUpdate(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function getAllDeviceDetails(){
	$.ajax({
		url : "getTrackDetails1Details",
		async : false,
		success : function(response) {
			console.log("response "+response);
			myMap = response;
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function deviceDetails(locations) {
	getVehicleStatusAndInfo(locations);
}

function infoTagFunction(response, count) {
	var URL = $('#fullURL').val();
	var infowindow = new google.maps.InfoWindow();
	var deviceId = response[count][0];
	
	var date = new Date(response[count][4]).toLocaleDateString();
	var time = new Date(response[count][4]).toLocaleTimeString();
	if(myMap[deviceId] != undefined){
		var vehicleId = myMap[deviceId][1];
		var vehicleNumber = myMap[deviceId][2];
		var employeeName = myMap[deviceId][3];

		var displayStatus = document.getElementById("infoTable" + deviceId);
		if (displayStatus == null) {
			displayStatus = "none";
		} else {
			displayStatus = document.getElementById("infoTable" + deviceId).style.display;
		}
		var infowindow = new google.maps.InfoWindow();
		var marker = null;

		for (var i = 0; i < markers.length; i++) {
			if (markers[i].id == deviceId) {
				marker = markers[i];
				break;
			}
		}

		var viewDetails = "View more";
		if (displayStatus == "table") {
			viewDetails = "Hide details";
		}

		var tagInfo = "<table id='infoTable" + deviceId
				+ "' width='280' style='font-weight: bold;color:black;display:"
				+ displayStatus + ";'>";
		var accStatus = response[count][5];
		if (accStatus.trim() == "00") {
			accStatus = "OFF";
		} else if (accStatus.trim() == "01") {
			accStatus = "ON";
		}

		var latlng = {
			lat : parseFloat(response[count][1]),
			lng : parseFloat(response[count][2])
		};

		
		var subGroupName = myMap[deviceId][5];
		var groupName = myMap[deviceId][6];
		 
		
		tagInfo += "<tr width='100%'><td width='45%'>Group</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
			+ groupName + "</td></tr>";
		
		tagInfo += "<tr width='100%'><td width='45%'>Subgroup</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
			+ subGroupName + "</td></tr>";
		
		tagInfo += "<tr width='100%'><td width='45%'>Speed</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ response[count][3] + " km</td></tr>";

		tagInfo += "<tr width='100%'><td width='45%'>Latitude</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ response[count][1] + "</td></tr>";
		tagInfo += "<tr width='100%'><td width='45%'>Longitude</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ response[count][2] + "</td></tr>";
		

		tagInfo += "<tr width='100%'><td width='45%'>Last Track Time </td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ date+ " " + time + "</td></tr>";
		

		tagInfo += "</td></tr></table>";
		var vehicleRunning = response[count][3];

		tagInfo += "<table  id='info" + deviceId
				+ "' width='280' style='font-weight: bold;color:black;display:table;' >";

		tagInfo += "<tr><td width='45%'>Vehicle&nbsp;Number</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ vehicleNumber.toUpperCase() + "</td></tr>";
		tagInfo += "<tr><td width='45%'>Employee</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'>"
				+ employeeName + "</td></tr>";

		if (accStatus.trim() == "OFF") {
			tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"
					+ URL
					+ "/resources/resources/images/red.png'  style='width:15px;height:15px;'>&nbsp;&nbsp;"
					+ "OFF" + "</td></tr>";
		} else if (accStatus.trim() == "ON" && parseInt(vehicleRunning) == 0) {
			accStatus = "idle";
			tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"
					+ URL
					+ "/resources/resources/images/blue.png' style='width:15px;height:15px;'>&nbsp;&nbsp;"
					+ "IDLE" + "</td></tr>";
		} else if (accStatus.trim() == "ON" && parseInt(vehicleRunning) > 0) {
			accStatus = "Running";
			tagInfo += "<tr><td width='45%'>Engine Status</td><td width='10%'>&nbsp;:&nbsp;</td><td width='45%'><img src='"
					+ URL
					+ "/resources/resources/images/green.png' style='width:15px;height:15px;'>&nbsp;&nbsp;"
					+ "RUNNING" + "</td></tr>";
		}

		tagInfo += "<tr><td width='45%'><div id='div" + deviceId
				+ "' onclick='showMoreINfo(\"" + deviceId
				+ "\")' style='cursor: pointer;padding-top:10px;'>";
		tagInfo += "<u>" + viewDetails + "</u>";
		tagInfo += "</div></td><td  width='45%' colspan='2' ><div style='padding-top: 10px;'><div onclick='changeTabTrack("+vehicleId+")' style='width:30px;float:left;cursor:pointer;text-decoration:underline;margin-right:10px'>Track</div>" +
						"<div onclick='changeTabTrace("+vehicleId+")' style='width:100px;float:left;cursor:pointer;text-decoration:underline;margin-left: 10px;'>Trace</div></div></td></tr></table>";
		
		var carIcon="";
		if (accStatus.trim() == "OFF") {
			carIcon = "carStop.png";
	    }else if (accStatus.trim() == "idle" && parseInt(vehicleRunning) == 0) {
	    	carIcon = "carIdle.png";
	    } else if (accStatus.trim() == "Running" && parseInt(vehicleRunning) > 0) {
	    	carIcon = "carStart.png";
	    }
		if (marker != null) {
			marker.setPosition(new google.maps.LatLng(response[count][1],
					response[count][2]));
			infowindow = marker.infoWind;
			infowindow.setContent(tagInfo);
		    marker.setIcon("resources/resources/images/"+carIcon);

		} else {
			marker = new google.maps.Marker({
				position : new google.maps.LatLng(response[count][1],
						response[count][2]),
				icon : 'resources/resources/images/'+carIcon
				});
			marker.id = deviceId;
			markers.push(marker);
			marker.setMap(map);
			marker.infoWind = infowindow;
			infowindow.setContent(tagInfo);

			google.maps.event.addListener(marker, 'click',
			(function(marker, count) {
				return function() {
					for (var i = 0; i < markers.length; i++) {
						markers[i].infoWind.close();
					}
					infowindow.setContent(tagInfo);
					infowindow.open(map, marker);

				}
			})(marker, count));
		}
	}
}

function changeTabTrack(vehicleCode){
	window.open($('#fullURL').val()+"/track?veh="+vehicleCode);
}

function changeTabTrace(vehicleCode){
	window.open($('#fullURL').val()+"/trace?veh="+vehicleCode);
}

function showMoreINfo(deviceId) {
	var tableStatus = document.getElementById("infoTable" + deviceId);
	if (tableStatus.style.display === "none") {
		document.getElementById("infoTable" + deviceId).style.display = "table";
		document.getElementById("div" + deviceId).innerHTML = "<u>Hide details</u>";
	} else {
		document.getElementById("infoTable" + deviceId).style.display = "none";
		document.getElementById("div" + deviceId).innerHTML = "<u>View more</u>";
	}
}

function clearMarkers() {
	for (var i = 0; i < markers.length; i++) {
		markers[i].setMap(null);
	}
	markers = [];
}

function getVehicleStatusAndInfo(response) {
	console.log("entered created");
	var running = 0;
	var idle = 0;
	var stop = 0;
	var groupArray = new Array();
	var offArray = new Array();
	var idleArray = new Array();
	var runningArray = new Array();
	var resultArray = new Array();
	var responseOffArray = new Array();
	var responseIdleArray = new Array();
	var responseRunningArray = new Array();
	var resultResponseArray = new Array();

	for (var i = 0; i < response.length; i++) {

		var deviceId = response[i][0];
		var vehStatus = response[i][5];
		var vehicleSpeed = response[i][3];
		var date = new Date(response[i][4]).toLocaleDateString();
		var time = new Date(response[i][4]).toLocaleTimeString();

		if(myMap[deviceId] != undefined){
			var vehicleNumber = myMap[deviceId][2];

			if (vehStatus.trim() == "00") {
				vehStatus = "OFF";
			} else if (vehStatus.trim() == "01") {
				vehStatus = "ON";
			}
			
			var editImg = $('<a>'); 
			editImg.attr('href', 'javascript:viewInfoTagClick('+response[i][0]+')');
			editImg.attr('onmouseout', 'normalImg(this)');
			editImg.attr('style','border-bottom:1px solid #5A738E;');
			
			var vehicleId = $('<div>'); 
			vehicleId.attr('id', "detailsUpdate"+response[i][0]);
			vehicleId.text(vehStatus.toUpperCase());
			
			var dateTimeId = $('<div>'); 
			dateTimeId.attr('id', "detailsDateUpdate"+response[i][0]);
			dateTimeId.text(date + " " + time);
			
	    	var subGroupName = myMap[deviceId][5];
	    	var groupName = myMap[deviceId][6];
	    	 
	    	editImg.text(vehicleNumber.toUpperCase());
			
			if (vehStatus.trim() == "OFF") {
				stop = stop + 1;
				offArray.push([ editImg.prop('outerHTML')+"<br>("+groupName+"-"+subGroupName+")",  vehicleId.prop('outerHTML'), dateTimeId.prop('outerHTML')  ]);
				responseOffArray.push(response[i]);
			} else if (vehStatus.trim() == "ON" && parseInt(vehicleSpeed) == 0) {
				vehStatus = "idle";
				vehicleId.text(vehStatus.toUpperCase());
				idle = idle + 1;
				idleArray.push([ editImg.prop('outerHTML')+"<br>("+groupName+"-"+subGroupName+")", vehicleId.prop('outerHTML'), dateTimeId.prop('outerHTML')  ]);
				responseIdleArray.push(response[i]);
			} else if (vehStatus.trim() == "ON" && parseInt(vehicleSpeed) > 0) {
				vehStatus = "Running";
				vehicleId.text(vehStatus.toUpperCase());
				running = running + 1;
				runningArray.push([ editImg.prop('outerHTML')+"<br>("+groupName+"-"+subGroupName+")",  vehicleId.prop('outerHTML'), dateTimeId.prop('outerHTML') ]);
				responseRunningArray.push(response[i]);
			}
			
			groupArray.push([ editImg.prop('outerHTML')+"<br>("+groupName+"-"+subGroupName+")", vehicleId.prop('outerHTML'), dateTimeId.prop('outerHTML') ]);
		}
	}

	document.getElementById("stopCount").innerHTML = stop;
	document.getElementById("runningCount").innerHTML = running;
	document.getElementById("idleCount").innerHTML = idle;

	if (document.getElementById("allOption").checked) {
		resultArray = groupArray;
		resultResponseArray = response;
	} else {
		if (document.getElementById("offOption").checked) {
			resultArray = resultArray.concat(offArray);
			resultResponseArray = resultResponseArray.concat(responseOffArray);
		}
		if (document.getElementById("idleOption").checked) {
			resultArray = resultArray.concat(idleArray);
			resultResponseArray = resultResponseArray.concat(responseIdleArray);
		}
		if (document.getElementById("runningOption").checked) {
			resultArray = resultArray.concat(runningArray);
			resultResponseArray = resultResponseArray.concat(responseRunningArray);
		}
	}
    var tmpHeight = $("#dy").height()-$('#vehicleStatusCount').height()-$(".header-fixed").height()-110;
	$('#vehicleStatusInfo').DataTable({
		data : resultArray,
		searching : false,
		paging : false,
		"autoWidth" : true,
		info : false,
		destroy : true,
		scrollX:false,
		scrollY: tmpHeight+'px',
	    scrollCollapse: true,
		columns : [ {
			title : "Vehicle Number"
		}, {
			title : "Status"
		}, {
			title : "Last Track Time"
		} ]
	});
	
	for (var i = 0; i < resultResponseArray.length; i++) {
		infoTagFunction(resultResponseArray, i);
	}
    $("img[src*='carStart.png'], img[src*='carIdle.png']").addClass("rotate-marker");
}

function viewInfoTagClick(deviceId){
	for (var i = 0; i < markers.length; i++) {
		markers[i].infoWind.close();
	}
	var marker = null;
	for (var i = 0; i < markers.length; i++) {
		if (markers[i].id == deviceId) {
			marker = markers[i];
			infowindow = marker.infoWind;
			infowindow.open(map, marker);
			break;
		}
	}
}

function getVehicleStatusAndInfoUpdate(response) {
	console.log("entered update");
    var oTable = $('#vehicleStatusInfo').dataTable();
    var running = 0;
	var idle = 0;
	var stop = 0;
	var groupArray = new Array();
	var offArray = new Array();
	var idleArray = new Array();
	var runningArray = new Array();
	var resultArray = new Array();
	var responseOffArray = new Array();
	var responseIdleArray = new Array();
	var responseRunningArray = new Array();
	var resultResponseArray = new Array();

	for (var i = 0; i < response.length; i++) {
		var deviceId = response[i][0];
		var vehStatus = response[i][5];
		var vehicleSpeed = response[i][3];
		var date = new Date(response[i][4]).toLocaleDateString();
		var time = new Date(response[i][4]).toLocaleTimeString();

		if(myMap[deviceId] != undefined){
			var vehicleNumber = myMap[deviceId][2];

			if (vehStatus.trim() == "00") {
				vehStatus = "OFF";
			} else if (vehStatus.trim() == "01") {
				vehStatus = "ON";
			}
			
			if (vehStatus.trim() == "OFF") {
				stop = stop + 1;
				responseOffArray.push(response[i]);
			} else if (vehStatus.trim() == "ON" && parseInt(vehicleSpeed) == 0) {
				vehStatus = "idle";
				idle = idle + 1;
				responseIdleArray.push(response[i]);
			} else if (vehStatus.trim() == "ON" && parseInt(vehicleSpeed) > 0) {
				vehStatus = "Running";
				running = running + 1;
				responseRunningArray.push(response[i]);
			}
			$("#detailsUpdate"+response[i][0]).text(vehStatus.toUpperCase());
			$("#detailsDateUpdate"+response[i][0]).text(date+" "+time);
		}
	}

	document.getElementById("stopCount").innerHTML = stop;
	document.getElementById("runningCount").innerHTML = running;
	document.getElementById("idleCount").innerHTML = idle;

	if (document.getElementById("allOption").checked) {
		resultResponseArray = response;
	} else {
		if (document.getElementById("offOption").checked) {
			resultResponseArray = resultResponseArray.concat(responseOffArray);
		}
		if (document.getElementById("idleOption").checked) {
			resultResponseArray = resultResponseArray.concat(responseIdleArray);
		}
		if (document.getElementById("runningOption").checked) {
			resultResponseArray = resultResponseArray.concat(responseRunningArray);
		}
	}
	
	for (var i = 0; i < resultResponseArray.length; i++) {
		infoTagFunction(resultResponseArray, i);
	}
    $("img[src*='carStart.png'], img[src*='carIdle.png']").addClass("rotate-marker");
}
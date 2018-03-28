jQuery.curCSS = function(element, prop, val) {
	return jQuery(element).css(prop, val);
};

function viewSelectVehicle() {
	var x2 = document.getElementById("md-bound");
	if (x2.style.display === "none" || x2.style.display === "") {
		x2.style.display = "block";
	} else {
		x2.style.display = "none";
	}
}

var markers = []
var map;

$(document).ready(function() {
	map = new google.maps.Map(document.getElementById('map'), {
		zoom : 7,
		center : {
			lat : 13.082680,
			lng : 80.270718
		},
		mapTypeId : google.maps.MapTypeId.ROADMAP,
		mapTypeControl : true,
		mapTypeControlOptions : {
			style : google.maps.MapTypeControlStyle.VERTICAL_BAR,
			position : google.maps.ControlPosition.TOP_RIGHT
		}
	});
	$.ajax({
		url : "getGroupList",
		async : false,
		success : function(response) {
			showBoundaryGroup(response, "#groupList", "Select Group");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});

});

$("#radius").keyup(function() {
	$('#map').locationpicker({
		radius : -1
	});
	$('#map').locationpicker({
		location : {
			latitude : $("#latValue").val(),
			longitude : $("#langValue").val()
		},
		radius : $("#radius").val(),
		inputBinding : {
			latitudeInput : $('#us3-lat'),
			longitudeInput : $('#us3-lon'),
			radiusInput : $('#us3-radius'),
			locationNameInput : $('#us3-address')
		},
		mapTypeId : google.maps.MapTypeId.ROADMAP,
		/*onchanged : function(currentLocation, radius, isMarkerDropped) {
			$("#latValue").val(currentLocation.latitude);
			$("#langValue").val(currentLocation.longitude);
		}*/
	});
});

function showBoundaryGroup(List, fieldId, fieldText) {
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object.id).html(
					object.groupName));
		});
	}
}

$("#groupList")
		.change(
				function() {
					var groupId = $("#groupList").val();
					if (groupId == 0) {
						$("#subGroupList").empty();
						$("#subGroupList").append(
								$('<option></option>').val("0").html(
										"Select Subgroup"));
						$("#vehicleList").empty();
						$("#vehicleList").append(
								$('<option></option>').val("0").html(
										"Select Vehicle"));
					} else {
						$("#vehicleList").empty();
						$("#vehicleList").append(
								$('<option></option>').val("0").html(
										"Select Vehicle"));
						getSubGroupForGroupInBoundary(groupId);
					}
					$('#map').locationpicker({
						location : {
							latitude : 13.082680,
							longitude : 80.270718
						},
						radius : 0
					});
				});

function getSubGroupForGroupInBoundary(groupId) {
	$.ajax({
		url : "getSubGroupForGroup",
		data : "groupId=" + groupId,
		async : false,
		success : function(response) {
			showSelectedSubGroupInBoundary(response, "#subGroupList",
					"Select Subgroup");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function showSelectedSubGroupInBoundary(List, fieldId, fieldText) {
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object[0])
					.html(object[1]));
		});
	}
}

$("#subGroupList")
		.change(
				function() {
					var groupId = $("#subGroupList").val();
					if (groupId == 0) {
						$("#vehicleList").empty();
						$("#vehicleList").append(
								$('<option></option>').val("0").html(
										"Select Vehicle"));
						$('#map').locationpicker({
							location : {
								latitude : 13.082680,
								longitude : 80.270718
							},
							radius : 0
						});
					} else {
						getVehicleForGroupInBoundary(groupId);
					}
				});

function getVehicleForGroupInBoundary(groupId) {
	$.ajax({
		url : "getGroupMappingListForGroupId",
		data : "groupId=" + groupId,
		async : false,
		success : function(response) {
			vehiclesListAppendInBoundary(response.groupMapDetails);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});

}

function vehiclesListAppendInBoundary(response) {
	var fieldId = $("#vehicleList");
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html("All Vehicle"));
	if (response != undefined && response.length > 0) {
		$.each(response, function(i) {
			var object = response[i].vehicle;
			fieldId.append($('<option></option>').val(object.id).html(
					object.vehicleCode + "-"
							+ object.vehicleNumber.toUpperCase()));
		});
	}
}

function showActionVehicle(List, fieldId, fieldText) {
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object.vehicle.id).html(
					object.vehicle.vehicleCode));
		});
	}
}

$("#vehicleList").change(function() {
	var vehicleId = $("#vehicleList").val();
	if (vehicleId != 0) {
		url = "getBoundaryForVehicle";
		getLocationForVehicle(vehicleId, url);
	} else {
		$('#map').locationpicker({
			location : {
				latitude : 13.082680,
				longitude : 80.270718
			},
			radius : 0
		});
	}
});

function getLocationForVehicle(vehicleId, url) {
	$.ajax({
		url : url,
		data : "vehicleId=" + vehicleId,
		async : false,
		success : function(response) {
			boundaryForVehicle(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function boundaryForVehicle(locations) {
	if (locations != "") {
		setLocatinPickerGeofence(locations.latitude, locations.longitude,
				locations.boundaryLine);
	} else {
		var vehicleId = $("#vehicleList").val();
		$.ajax({
			url : "getTrackDetailsForVehicle1",
			data : "vehicleId=" + vehicleId,
			async : false,
			success : function(response) {
				trackerVehicle(response);
			},
			error : function(response) {
				displayMessage("Error" + response);
			},
			method : "GET"
		});
	}
}

function setLocatinPickerGeofence(latitude1, longitude1, boundaryLine1) {
	$('#map').locationpicker({
		radius : -1
	});
	$('#map').locationpicker({
		location : {
			latitude : latitude1,
			longitude : longitude1
		},
		radius : boundaryLine1,
		inputBinding : {
			latitudeInput : $('#us3-lat'),
			longitudeInput : $('#us3-lon'),
			radiusInput : $('#us3-radius'),
			locationNameInput : $('#us3-address')
		},
		mapTypeId : google.maps.MapTypeId.ROADMAP,
		onchanged : function(currentLocation, radius, isMarkerDropped) {
			$("#latValue").val(currentLocation.latitude);
			$("#langValue").val(currentLocation.longitude);
		}
	});
	$("#radius").val(boundaryLine1);
	$("#latValue").val(latitude1);
	$("#langValue").val(longitude1);
}

function trackerVehicle(locations) {
	setLocatinPickerGeofence(locations[0][1], locations[0][2], 0);
}

function clearMarkers() {
	for (var i = 0; i < markers.length; i++) {
		markers[i].setMap(null);
	}
	markers = [];
}

$("#setBoundary").click(function() {
	manageBoundary(this);
});

function manageBoundary(target) {
	var id = $("#boundaryId").val();
	var groupId = $("#groupList").val();
	var subGroupId = $("#subGroupList").val();
	var vehicleCode = $("#vehicleList").val();
	var latValue = $("#latValue").val();
	var langValue = $("#langValue").val();
	var boundaryLine = $("#radius").val();
	var url = "insertBoundaryDetails";
	var method = "POST";
	var subGroup = true;

	if (groupId.trim() == "0" || groupId == undefined) {
		alert("please select group");
		return false;
	}
	if (subGroupId.trim() == "0" || subGroupId == undefined) {
		alert("please select subGroup");
		return false;
	}
	if (vehicleCode != undefined && vehicleCode.trim() != "0") {
		subGroup = false;
	}
	if (boundaryLine.trim() == "" || boundaryLine == undefined) {
		alert("please set boundary limit");
		return false;
	}
	
	if(subGroup){
		url = "boundaryForSubGroup";
		vehicleCode = $("#subGroupList").val();
	}
	
	var input = {
		"id" : id,
		"vehicleCode" : vehicleCode,
		"latitude" : latValue,
		"longitude" : langValue,
		"boundaryLine" : boundaryLine,

	};
	sendRequest(url, input, method, "clearBoundaryFields");
}

function menuStatus(){
	var x = document.getElementById("md-bound");
	x.style.display = "none";
}

function clearBoundaryFields(response) {
	displayMessage(response.result);
	$('#map').locationpicker({
		location : {
			latitude : 13.082680,
			longitude : 80.270718
		},
		radius : 0
	});
	$("#vehicleList").val(0);
	$("#radius").val("0");
	$("#latValue").val("13.082680");
	$("#langValue").val("80.270718");
}
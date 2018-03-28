$(document).ready(function() {
	$.ajax({
		url : "getDeviceList",
		async : false,
		success : function(response) {
			showDeviceList(response,"#deviceSelect","Select Device");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	
	$.ajax({
		url : "getVehiclelist",
		async : false,
		success : function(response) {
			showVehicleList(response,"#vehicleSelect","Select Vehicle");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	
	showDeviceMappingList();
});


function showDeviceList(List,fieldId,fieldText){
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append(
	        $('<option></option>').val("0").html(fieldText)
	    );
	if(List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append(
		        $('<option></option>').val(object.id).html(object.deviceType)
		    );
		});
	}
}

function showVehicleList(List,fieldId,fieldText){
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append(
	        $('<option></option>').val("0").html(fieldText)
	    );
	if(List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append(
		        $('<option></option>').val(object.id).html(object.vehicleCode+"-"+object.vehicleNumber.toUpperCase())
		    );
		});
	}
}

function showDeviceMappingList(){
	$.ajax({
		url : "getDeviceMappingList",
		async : false,
		success : function(response) {
			mappingList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}     

$('#deviceMappingTable').on('click', '[name="editDeviceMapping"]', function(){
	populateDeviceMapping(this);
});

$('#deviceMappingTable').on('click', '[name="deleteDeviceMapping"]', function(){
	manageDeviceMapping(this);
});

$("#createDeviceMapping,#updateDeviceMapping").click(function() {
	manageDeviceMapping(this);
});


function mappingList(mappingList){
	var URL = $('#fullURL').val();
	var mappingArray = new Array();
	if(mappingList != undefined && mappingList.length > 0) {
    	$.each(mappingList, function(i) {
    		 var mappingObject = mappingList[i];
    		 
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', mappingObject.id+"edit");
    		 editImg.attr('name', 'editDeviceMapping');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteDeviceMapping');
        	 statusImg.attr('id', mappingObject.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 mappingArray.push([mappingObject.device.deviceType,mappingObject.vehicle.vehicleCode+"-"+mappingObject.vehicle.vehicleNumber.toUpperCase(),editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#deviceMappingTable').DataTable({
		data : mappingArray,
		destroy: true,
		columns : [ {
			title : "Device Id"
		}, 
		{
			title : "Vehicle"
		}, 
		{
			title : "Edit"
		}, {
			title : "Delete"
		}  ]
	});
}

function manageDeviceMapping(target){
	var deviceMappingId = $("#deviceMappingId").val();
	var deviceCode = $("#deviceSelect").val();
	var vehicleCode = $("#vehicleSelect").val();
	
	var URL = $("#fullURL").val();
	var method = "POST";
	var url = "insertDeviceMapping";
	var deleted = 0;
	
	if(target.name == "deleteDeviceMapping") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			deviceMappingId = target.id.replace(/disable|edit|activate/g,"");
			
			var deviceCodeId = $(target).closest("tr").find('td:eq(0)').text();
			
			deviceCode = $("#deviceSelect option").filter(function() {
				return $(this).text() == deviceCodeId;
			}).first().attr("value");
	    
			vehicleCodeId = $(target).closest("tr").find('td:eq(1)').text();
	    
			vehicleCode =  $("#vehicleSelect option").filter(function() {
			return $(this).text() == vehicleCodeId;
			}).first().attr("value");
			
			deleted = 1;
			url = "deleteDeviceMapping";
		}else{
			return false;
		}
	}else if(target.id == "updateDeviceMapping"){
		url = "updateDeviceMapping";
	}
	if(target.name != "deleteDeviceMapping"){
		if(deviceCode.trim() == "0"){
			displayMessage("Device must be selected");
			return false;
		}
		if(vehicleCode.trim() == "0"){
			displayMessage("Vehicle must be selected");
			return false;
		}
	}
	var device = {
			"id" : deviceCode
	}
	var vehicle = {
			"id" : vehicleCode
	}
	
	var input = {
 			"id"        : deviceMappingId,	
 			"device"   : device,
 			"vehicle"  : vehicle,
 			"deleted"   : deleted
	};
	sendRequest(url, input, method,"deviceMappingResponseView");
}

function deviceMappingResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearDeviceMapping();
		showDeviceMappingList();
	}
	displayMessage(response.result);
}

function populateDeviceMapping(target){
	$("#deviceMappingId").val(target.id.replace(/disable|edit|activate/g,""));
	var deviceCode  =  $(target).closest("tr").find('td:eq(0)').text();
	var vehicleCode = $(target).closest("tr").find('td:eq(1)').text();
	
	var deviceCodeId = $("#deviceSelect option").filter(function() {
		return $(this).text() == deviceCode;
	}).first().attr("value");
	var vehicleCodeId = $("#vehicleSelect option").filter(function() {
		return $(this).text() == vehicleCode;
	}).first().attr("value");
	$("#deviceSelect").val(deviceCodeId);
	$("#vehicleSelect").val(vehicleCodeId);
	
	$("#createDeviceMapping").hide();
	$("#updateDeviceMapping").show();
}

function clearDeviceMapping(){
	displayMessage("");
	$("#deviceMappingId").val("0");
	$("#deviceSelect").val("0");
	$("#vehicleSelect").val("0");
	$("#createDeviceMapping").show();
	$("#updateDeviceMapping").hide();
}
$(document).ready(function() {
	$.ajax({
		url : "getVehiclelist",
		async : false,
		success : function(response) {
			showVehicleList(response,"#selectVehicle","Select Vehicle");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	
	$.ajax({
		url : "getEmployeeList",
		async : false,
		success : function(response) {
			showEmployeeList(response,"#employeeSelect","Select Employee");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	
	showVehicleMappingList();
});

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

function showEmployeeList(List,fieldId,fieldText){
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append(
	        $('<option></option>').val("0").html(fieldText)
	    );
	if(List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append(
		        $('<option></option>').val(object.id).html(object.employeeName)
		    );
		});
	}
}

function showVehicleMappingList(){
	$.ajax({
		url : "getVehicleMappingList",
		async : false,
		success : function(response) {
			//clearVehicle();
			vehicleMappingList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}     

$('#vehicleMappingTable').on('click', '[name="editVehicleMapping"]', function(){
	populateVehicleMapping(this);
});

$('#vehicleMappingTable').on('click', '[name="deleteVehicleMapping"]', function(){
	manageVehicleMapping(this);
});

$("#createVehicleMapping,#updateVehicleMapping").click(function() {
	manageVehicleMapping(this);
});


function vehicleMappingList(mappingList){
	var URL = $('#fullURL').val();
	var mappingArray = new Array();
	if(mappingList != undefined && mappingList.length > 0) {
    	$.each(mappingList, function(i) {
    		 var mappingObject = mappingList[i];
    		 
    		 
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', mappingObject.id+"edit");
    		 editImg.attr('name', 'editVehicleMapping');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteVehicleMapping');
        	 statusImg.attr('id', mappingObject.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	
        	 
        	 mappingArray.push([mappingObject.vehicle.vehicleCode+"-"+mappingObject.vehicle.vehicleNumber.toUpperCase(),mappingObject.employee.employeeName,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#vehicleMappingTable').DataTable({
		data : mappingArray,
		destroy: true,
		columns : [ {
			title : "Vehicle"
		}, 
		{
			title : "Employee Name"
		}, 
		{
			title : "Edit"
		}, {
			title : "Delete"
		}  ]
	});
}

function manageVehicleMapping(target){
	var vehicleMappingId = $("#vehicleMappingId").val();
	var vehicleCode = $("#selectVehicle").val();
	var employeeCode = $("#employeeSelect").val();
	var URL = $("#fullURL").val();
	var method = "POST";
	var url = "insertVehicleMapping";
	var deleted = 0;
	
	if(target.name == "deleteVehicleMapping") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			
			vehicleMappingId = target.id.replace(/disable|edit|activate/g,"");
			var vehicleCodeId = $(target).closest("tr").find('td:eq(0)').text();
			
			vehicleCode = $("#deviceSelect option").filter(function() {
				return $(this).text() == vehicleCodeId;
			}).first().attr("value");
	    
			var employeeCodeId = $(target).closest("tr").find('td:eq(1)').text();
	    
			employeeCode =  $("#vehicleSelect option").filter(function() {
			return $(this).text() == employeeCodeId;
			}).first().attr("value");
			
			deleted = 1;
			url = "deleteVehicleMapping";
		}else{
			return false;
		}
	}else if(target.id == "updateVehicleMapping"){
		url = "updateVehicleMapping";
	}
	if(target.name != "deleteVehicleMapping"){
		if(vehicleCode.trim() == "0"){
			displayMessage("Vehicle must be selected");
			return false;
		}
		if(employeeCode.trim() == "0"){
			displayMessage("Employee must be selected");
			return false;
		}
	}
	var vehicle = {
			"id" : vehicleCode
	}
	var employee = {
			"id" : employeeCode
	}
	
	var input = {
 			"id"        : vehicleMappingId,	
 			"vehicle"   : vehicle,
 			"employee"  : employee,
 			"deleted"   : deleted
	};
	sendRequest(url, input, method,"vehicleMappingResponseView");
}

function vehicleMappingResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearVehicle();
		showVehicleMappingList();
	}
	displayMessage(response.result);
}

function populateVehicleMapping(target){
	$("#vehicleMappingId").val(target.id.replace(/disable|edit|activate/g,""));
	var vehicleCode  =  $(target).closest("tr").find('td:eq(0)').text();
	var employeeCode = $(target).closest("tr").find('td:eq(1)').text();
	
	var vehicleCodeId = $("#selectVehicle option").filter(function() {
		return $(this).text() == vehicleCode;
	}).first().attr("value");
	
	var employeeCodeId = $("#employeeSelect option").filter(function() {
		return $(this).text() == employeeCode;
	}).first().attr("value");
	
	$("#selectVehicle").val(vehicleCodeId);
	$("#employeeSelect").val(employeeCodeId);
	
	$("#createVehicleMapping").hide();
	$("#updateVehicleMapping").show();
}

function clearVehicle(){
	displayMessage("");
	$("#vehicleMappingId").val("0");
	$("#selectVehicle").val("0");
	$("#employeeSelect").val("0");
	$("#createVehicleMapping").show();
	$("#updateVehicleMapping").hide();
}

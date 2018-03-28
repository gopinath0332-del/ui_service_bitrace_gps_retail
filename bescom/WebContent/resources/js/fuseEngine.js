$(document).ready(function() {
	showVehEnglist();	
	$.ajax({
		url : "getGroupList",
		async : false,
		success : function(response) {
			showGroup(response, "#selectGroup", "Select Group");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
});

function showVehEnglist(){
	$.ajax({
		url : "getVehEnglist",
		async : false,
		success : function(response) {
			getVehEnglist(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  

function getVehEnglist(vehEngList){
	var URL = $('#fullURL').val();
	
	var vehEngArray = new Array();
	 var engineStatus = "";
	if(vehEngList != undefined && vehEngList.length > 0) {
    	$.each(vehEngList, function(i) {
    		 var vehEng = vehEngList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', vehEng[0]+"edit");
    		 editImg.attr('name', 'editEng');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteSos');
        	 statusImg.attr('id',vehEng[0]+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	
        	 var groupName = "";
        	 var subGroupName = "";
        	 
        	 $.ajax({
    			url : "getSubGroup",
    			data : "vehicleId="+vehEng[0],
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
        	 
	    	if(vehEng[3] == 1){
	    		engineStatus = "ON"
	    		 
	    	}else if(vehEng[3] == 0){
	    		engineStatus = "OFF" 
	    	}
	    	vehEngArray.push([groupName,subGroupName,vehEng[1]+"-"+vehEng[2].toUpperCase(),engineStatus,editImg.prop('outerHTML')]);
    	});
	}
	$('#engStatusTable').DataTable({
		data : vehEngArray,
		destroy: true,
		columns : [  {
			title : "Group"
		 },
		 {
			title : "SubGroup"
		 },
		 {
			title : "Vehicle"
		 },
		 {
			title : "Engine Status"
		 },
		 {
			title : "Edit"
		 } ]
	});
}

$('#engStatusTable').on('click', '[name="editEng"]', function(){
	populateSos(this);
});

$("#createEng").click(function() {
	manageSos(this);
});

function manageSos(target){
	var engId = $("#engId").val();
	var selectGroup = $("#selectGroup").val();
	var selectSubGroup = $("#selectSubGroup").val();
	var vehicleCode = $("#selectFuseVehicle").val();
	var vehicleStatus = $("#selectEngineStatus").val();
	var URL = $("#fullURL").val();
	var method = "POST";
	var url = "insertVehEngStatus";
	
	if(target.id == "createEng"){
		url = "updateVehEngStatus";
	}
	if($("#selectGroup").val() == 0){
		displayMessage("Group must be selected");
		return false;
	}
	if($("#selectSubGroup").val() == 0){
		displayMessage("Sub Group must be selected");
		return false;
	}
	if($("#selectFuseVehicle").val() == 0){
		displayMessage("Vehicle must be selected");
		return false;
	}
	if($("#selectEngineStatus").val() == 0){
		displayMessage("Select Engine Status");
		return false;
	}
	
	if(vehicleStatus == "1"){
		vehicleStatus = 1;
	}
	if(vehicleStatus == "2"){
		vehicleStatus = 0;
	}
	
	var vehicle = {
			"id" : vehicleCode
	}
	
	var input = {
 			"id"          : engId,	
 			"vehicle"     : vehicle,
 			"engineStatus":vehicleStatus
	};
	sendRequest(url, input, method,"sosResponseView");
}

function sosResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearEng();
		showVehEnglist();
	}
	displayMessage(response.result);
}

function populateSos(target){
	$("#engId").val(target.id.replace(/disable|edit|activate/g,""));
	
	var groupName = $(target).closest("tr").find('td:eq(0)').text();
	var groupId = $("#selectGroup option").filter(function() {
		return $(this).text() == groupName;
	}).first().attr("value");
	$("#selectGroup").val(groupId);
	
	getSubGroupForGroup(groupId);
	
	var subGroupName = $(target).closest("tr").find('td:eq(1)').text();
	var subGroupId = $("#selectSubGroup option").filter(function() {
		return $(this).text() == subGroupName;
	}).first().attr("value");
	$("#selectSubGroup").val(subGroupId);
	
	getVehicleForGroup(subGroupId);
	
	var vehicleSelect = $(target).closest("tr").find('td:eq(2)').text();
	
	var vehicleCode = $("#selectFuseVehicle option").filter(function() {
		return $(this).text() == vehicleSelect;
	}).first().attr("value");
	
	var vehicleStatus = $(target).closest("tr").find('td:eq(3)').text();
	var vehicleStatusCode = $("#selectEngineStatus option").filter(function() {
		return $(this).text() == vehicleStatus;
	}).first().attr("value");
	
	$("#selectFuseVehicle").val(vehicleCode);
	$("#selectEngineStatus").val(vehicleStatusCode);
}

function clearEng(){
	displayMessage("");
	$("#engId").val("0");
	$("#selectFuseVehicle").val("0");  
	$("#selectEngineStatus").val("0");
}

function clearEngineStatus(){
	displayMessage("");
	$("#engId").val("0");
	$("#selectGroup").val("0");
	$("#selectSubGroup").empty(); 
	$("#selectSubGroup").append($('<option></option>').val("0").html("Select Sub-Group")); 
	$("#selectFuseVehicle").empty();
	$("#selectFuseVehicle").append($('<option></option>').val("0").html("Select Vehicle")); 
	$("#selectEngineStatus").val("0");
}

function showGroup(List, fieldId, fieldText) {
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

$("#selectGroup").change(function() {
	var groupId = $("#selectGroup").val();
	if(groupId == 0){
		$("#selectSubGroup").empty(); 
		$("#selectSubGroup").append($('<option></option>').val("0").html("Select Sub-Group")); 
		$("#selectFuseVehicle").empty();
		$("#selectFuseVehicle").append($('<option></option>').val("0").html("Select Vehicle")); 
	}
	else{
		$("#selectFuseVehicle").empty(); 
		$("#selectFuseVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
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

$("#selectSubGroup").change(function(){
	var groupId = $("#selectSubGroup").val();
	if(groupId == 0){
		$("#selectFuseVehicle").empty(); 
		$("#selectFuseVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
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

function vehiclesListAppend(response){
	var fieldId = $("#selectFuseVehicle");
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

$("#selectFuseVehicle").change(function(){
	if($("#selectFuseVehicle").val() != 0){
		$("#engId").val($("#selectFuseVehicle").val());
		var table = $('#engStatusTable').DataTable();
		table.rows().every(function(){
			if($("#selectFuseVehicle option:selected").text() == this.data()[2]){
				var vehicleStatus = this.data()[3];
				var vehicleStatusCode = $("#selectEngineStatus option").filter(function() {
					return $(this).text() == vehicleStatus;
				}).first().attr("value");
				$("#selectEngineStatus").val(vehicleStatusCode);
			}
		});
	}
	else{
		$("#selectEngineStatus").val(0);
	}
});
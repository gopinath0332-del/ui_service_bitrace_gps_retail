$(document).ready(function() {
	showVehiclesForGM();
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
	getGroupMappingList();

});

function showVehiclesForGM(){
	$.ajax({
		url : "getVehiclelistForGM",
		async : false,
		success : function(response) {
			showVehicle(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function getGroupMappingList(){
	$.ajax({
		url : "getGroupMappingList",
		async : false,
		success : function(response) {
			groupMappingList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

$(document).bind('click', function(e) {
	var $clicked = $(e.target);
	if (!$clicked.parents().hasClass("dropdown")) $(".dropdown dd ul").hide();
});

$(".dropdown11 dt a").on('click', function() {
	$(".dropdown11 dd ul").slideToggle('fast');
});

$(".dropdown11 dd ul li a").on('click', function() {
	$(".dropdown11 dd ul").hide();
});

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

function showVehicle(vehicles) {
	var vehicleId = $('#selectVehicleId');
	vehicleId.empty();
	vehicleId.append($('<li></li>').html('<input type="checkbox" onclick="selectAll(this)" style="margin-right:5px;" name="vehicleList" value="0" />All'));
	if(vehicles != undefined && vehicles.length > 0) {
		$.each(vehicles, function(i) {
			var vehicle = vehicles[i];
			vehicleId.append($('<li></li>').html('<input type="checkbox" style="margin-right:5px;" name="vehicleList" value="'+vehicle.id+'" />'+vehicle.vehicleCode+"-"+vehicle.vehicleNumber.toUpperCase()));
		});
	}
}

$('#groupMappingTable').on('click', '[name="editGroupMapping"]', function(){
	populateGroupMapping(this);
});

$('#groupMappingTable').on('click', '[name="deleteGroupMapping"]', function(){
	manageGroupMapping(this);
});

$("#createGroupMapping,#updateGroupMapping").click(function() {
	manageGroupMapping(this);
});

$('#selectVehicleId').on('click', '[name="vehicleList"]', function(){
	selectVehicleList(this);
});

function selectVehicleList(target){
	if ($(target).val() == 0)
		selectAll(target);
	else
		unSelectAll();
	
}
function selectAll(target) {
	if (false == $(target).prop("checked")) {
		$("input[name='vehicleList']").prop('checked', false);
	} else
		$("input[name='vehicleList']").prop("checked", true);
}

function unSelectAll() {
	$("input[name='vehicleList']").each(function() {
		if ($(this).val() == 0) {
			$(this).prop("checked", false);
		}
	});
}

$("#selectGroup").change(function() {
	$("#createGroupMapping").show();
	$("#updateGroupMapping").hide();
	showVehiclesForGM();
	$("input[name='vehicleList']").prop('checked', false);
	var groupId = $("#selectGroup").val();
	if(groupId !== 0){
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

function groupMappingList(groupList) {
	var URL = $('#fullURL').val();
	var groupMappingArray = new Array();
	if (groupList != undefined && groupList.length > 0) {
		$.each(groupList, function(i) {
			var groupListObject = groupList[i];
			var vehicleCode = "";
       	    var vehicleCodes = "";
       	    
       	 $.each(groupListObject.groupMapDetails,function(j){
    		 var vehicleDetails = groupListObject.groupMapDetails[j];
    		 if(parseInt(vehicleDetails.vehicle.deleted) != 1){
	    		 vehicleCode += vehicleDetails.vehicle.vehicleCode+"-"+vehicleDetails.vehicle.vehicleNumber.toUpperCase();
	    		 vehicleCodes += vehicleDetails.vehicle.id;
				 if(groupListObject.groupMapDetails.length > (j+1)){
					 vehicleCode +=  "," ;
					 vehicleCodes +=  "," ;
				 }
    		 }
    	 });
       	    
			var editImg = $('<img>');
			editImg.attr('src', URL + '/resources/resources/images/edit.png');
			editImg.attr('id', groupListObject.groupMapId + "edit");
			editImg.attr('name', 'editGroupMapping');
			editImg.attr('groupMappingCode', vehicleCodes);
			editImg.attr('style', 'cursor: pointer');
			editImg.attr('onmouseover', 'bigImg(this)');
    		editImg.attr('onmouseout', 'normalImg(this)');

			var statusImg = $('<img>');
			statusImg.attr('src', URL+ '/resources/resources/images/delete.png');
			statusImg.attr('name', 'deleteGroupMapping');
			statusImg.attr('id', groupListObject.groupMapId + "activate");
			statusImg.attr('groupMappingCode', vehicleCodes);
			statusImg.attr('style', 'cursor: pointer');
			statusImg.attr('onmouseover', 'bigImg(this)');
        	statusImg.attr('onmouseout', 'normalImg(this)');

        	if(vehicleCode.trim() != ""){
				groupMappingArray.push([ groupListObject.subGroup.group.groupName,groupListObject.subGroup.subGroupName,
				vehicleCode, editImg.prop('outerHTML'),
						statusImg.prop('outerHTML') ]);
        	}
		});
	}
	
	$('#groupMappingTable').DataTable({
		data : groupMappingArray,
		destroy : true,
		columns : [ {
			title : "Group Name"
		},
		{
			title : "Sub-Group"
		},
		{
			title : "Vehicle"
		}, 
		{
			title : "Edit"
		}, 
		{
			title : "Delete"
		} ]
	});
}

function manageGroupMapping(target){
	var groupMappingId = $("#groupMappingId").val();
	var URL = $("#fullURL").val();
	var selectSubGroupId = $("#selectSubGroup").val();
	var selectGroupId = $("#selectGroup").val();
	var selectVehicle= "";
	var selectoption = [];
	
	$('#selectVehicleId :checked').each(function(i, checked){ 
		selectoption[i] = $(checked).val(); 
	});
	
	$.each(selectoption,function(index,value){
		if(value != 0){
			selectVehicle += value;
		if(selectoption.length > (index+1))
			selectVehicle +=  "," ;
		}
	});
	var method = "POST";
	var url = "insertGroupMapping";
	var deleted = 0;
	
	if(target.name == "deleteGroupMapping") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			groupMappingId = target.id.replace(/disable|edit|activate/g,"");
			selectGroup = $(target).closest("tr").find('td:eq(0)').text();
			selectSubGroup = $(target).closest("tr").find('td:eq(1)').text();
			selectVehicleId = $(target).closest("tr").find('td:eq(2)').text();
			
			selectGroupId = $("#selectGroup option").filter(function() {
				return $(this).text() == selectGroup;
			}).first().attr("value");
			
			selectSubGroupId = $("#selectSubGroup option").filter(function() {
				return $(this).text() == selectSubGroup;
			}).first().attr("value");
			
			deleted = 1;
			url = "deleteGroupMapping";
		}else{
			return false;
		}
	}else if(target.id == "updateGroupMapping"){
		url = "updateGroupMapping";
	}
	if(target.name != "deleteGroupMapping"){
		if($("#selectGroup").val() == 0){
			displayMessage("Group must be selected");
			return false;
		}
		if($("#selectSubGroup").val() == 0){
			displayMessage("Sub Group must be selected");
			return false;
		}
		
		if(selectVehicle.trim() == ""){
			displayMessage("Vehicle must be selected");
			return false;
		}
	}
	var GroupMapDetails = new Array();
	var vehicleId = selectVehicle.split(",");
	$.each(vehicleId, function(i) {
		var vehicle = {
				"id" : vehicleId[i]
		}
		var GroupMapDetail = {
				"id" : "0",
				"vehicle" : vehicle,
				"groupMapId" : ""
		}
		GroupMapDetails.push(GroupMapDetail);
	});
	
	var subGroup = {
			"id" : selectSubGroupId
	}
	var input = {
 			"groupMapId" : groupMappingId,	
 			"subGroup" : subGroup,
 			"groupMapDetails" : GroupMapDetails,
 			"deleted" : deleted
	};
	sendRequest(url, input, method,"groupMappingResponseView");
}

function groupMappingResponseView(response){
	
	if(response.result.indexOf("Success") !== -1){
		clearGroupMappingFields();
		getGroupMappingList();
	}
	displayMessage(response.result);
	
}

function populateGroupMapping(target){
	clearGroupMappingFields();
	$("input[name='vehicleList']").prop('checked', false);
	$("#groupMappingId").val(target.id.replace(/disable|edit|activate/g,""));
	var selectGroupValue = $(target).closest("tr").find('td:eq(0)').text();
	
	selectGroup = $("#selectGroup option").filter(function() {
		return $(this).text() == selectGroupValue;
	}).first().attr("value");
	
	$("#selectGroup").val(selectGroup);
	
	getSubGroupForGroup(selectGroup);
	
    var selectSubGroupValue = $(target).closest("tr").find('td:eq(1)').text();
	
    selectSubGroup = $("#selectSubGroup option").filter(function() {
		return $(this).text() == selectSubGroupValue;
	}).first().attr("value");
	
    getVehiclesForSubGr($("#groupMappingId").val());
    
	var selectVehicleId = $(target).closest("tr").find('td:eq(2)').text();
	
	var vehicleIds = $(target).attr("groupMappingCode");
	var vehicleId = vehicleIds.split(",");
	$.each(vehicleId, function(i) {
		$("input[name='vehicleList']").each( function () {	
			if($(this).val() == vehicleId[i])
				$(this).prop( "checked", true );
		});
	});
	
	$("#selectSubGroup").val(selectSubGroup);
	$("#createGroupMapping").hide();
	$("#updateGroupMapping").show();
}

function clearGroupMappingFields(){
	displayMessage("");
	$("#groupMappingId").val("0");
	$("#selectGroup").val("0");
	$("#selectSubGroup").val("0");
	$("#selectSubGroup").empty();
	$("#selectSubGroup").append($('<option></option>').val("0").html("Select Sub-Group"));
	showVehiclesForGM();
	$("#createGroupMapping").show();
	$("#updateGroupMapping").hide();
}

$("#selectSubGroup").change(function(){
	$("#createGroupMapping").show();
	$("#updateGroupMapping").hide();
	showVehiclesForGM();
	$("input[name='vehicleList']").prop('checked', false);
	if($("#selectSubGroup").val() != 0){
		var table = $('#groupMappingTable').DataTable();
		table.rows().every(function(){
			if($("#selectGroup option:selected").text() == this.data()[0] && 
					$("#selectSubGroup option:selected").text() == this.data()[1]){
				var vehicleNames = $($.parseHTML(this.data()[3]));
				$("#groupMappingId").val(vehicleNames.attr("id").replace(/disable|edit|activate/g,""));
				
				getVehiclesForSubGr($("#groupMappingId").val());
				
				var vehicleName = vehicleNames.attr("groupMappingCode").split(",");
				$.each(vehicleName, function(i) {
					$("input[name='vehicleList']").each( function () {	
						if($(this).val() == vehicleName[i])
							$(this).prop( "checked", true );
					});
				});
				$("#createGroupMapping").hide();
				$("#updateGroupMapping").show();
			}
		});
	}
});

function getVehiclesForSubGr(groupMapId){
	$.ajax({
		url : "getVehiclelistForGroupMapId",
		data : "id=" + groupMapId,
		async : false,
		success : function(response) {
			appendVehicle(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function appendVehicle(vehicles) {
	var vehicleId = $('#selectVehicleId');
	if(vehicles != undefined && vehicles.length > 0) {
		$.each(vehicles, function(i) {
			var vehicle = vehicles[i];
			vehicleId.append($('<li></li>').html('<input type="checkbox" style="margin-right:5px;" name="vehicleList" value="'+vehicle.id+'" />'+vehicle.vehicleCode+"-"+vehicle.vehicleNumber.toUpperCase()));
		});
	}
}
$(document).ready(function() {

	$.ajax({
		url : "getGroupList",
		async : false,
		success : function(response) {
			showActionGroup(response, "#selectGroupId", "Select Group");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});

	$.ajax({
		url : "getActionlist",
		async : false,
		success : function(response) {
			showActionOwner(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	$.ajax({
		url : "getAlertTypelist",
		async : false,
		success : function(response) {
			showAlertType(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	$.ajax({
		url : "getAlertlist",
		async : false,
		success : function(response) {
			showAlert(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	getActionMappingList();
});

$(function () {
	
    $(".actionOwnerCheck").click(function () {
        if ($(this).is(":checked")) {
            $("#actionOwnerCheckId").addClass("highlight");
            $("#actionOwnerCheckId").text("Action Owner Selected");
        } else {
        	var allChecked = true;
			var checkboxes = document.getElementsByName("actionList");
			for (var i = 1; i < checkboxes.length; i++) {
				if (checkboxes[i].checked) {
					allChecked = false;
				}
			}
			if(allChecked){
				$("#actionOwnerCheckId").removeClass("highlight");
				$("#actionOwnerCheckId").text("Select Action Owner");
			}
        }
    });
    
    $(".alertTypeCheck").click(function () {
        if ($(this).is(":checked")) {
            $("#alertTypeCheckId").addClass("highlight");
            $("#alertTypeCheckId").text("Action Type Selected");
        } else {
        	var allChecked = true;
			var checkboxes = document.getElementsByName("actionAlert");
			for (var i = 1; i < checkboxes.length; i++) {
				if (checkboxes[i].checked) {
					allChecked = false;
				}
			}
			if(allChecked){
				$("#alertTypeCheckId").removeClass("highlight");
				$("#alertTypeCheckId").text("Select Action Type");
			}
        }
    });
    
    $(".alertCheck").click(function () {
        if ($(this).is(":checked")) {
            $("#alertCheckId").addClass("highlight");
            $("#alertCheckId").text("Alert Selected");
        } else {
        	var allChecked = true;
			var checkboxes = document.getElementsByName("actionPlan");
			for (var i = 1; i < checkboxes.length; i++) {
				if (checkboxes[i].checked) {
					allChecked = false;
				}
			}
			if(allChecked){
				$("#alertCheckId").removeClass("highlight");
				$("#alertCheckId").text("Select Alert");
			}
        }
    });
   
});

function showActionSubGroup(List, fieldId, fieldText) {
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object.id).html(
					object.subGroupName));
		});
	}
}

$("#selectGroupId").change(function() {
	$("#createActionMapping").show();
	$("#updateActionMapping").hide();
	var groupId = $("#selectGroupId").val();
	if(groupId == 0){
		$("#selectActionSubGroup").empty(); 
		$("#selectActionSubGroup").append($('<option></option>').val("0").html("Select Subgroup")); 
		var vehicleId = $('#multiSelectVehicle');
		vehicleId.empty();
	}
	else{
		var vehicleId = $('#multiSelectVehicle');
		vehicleId.empty();
		getSubGroupForGroup(groupId);
	}
});

function getSubGroupForGroup(groupId){
	$.ajax({
		url : "getSubGroupForGroup",
		data : "groupId="+groupId,
		async : false,
		success : function(response) {
			showSelectedSubGroup(response, "#selectActionSubGroup", "Select Subgroup");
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

$("#selectActionSubGroup").change(function() {
	$("#createActionMapping").show();
	$("#updateActionMapping").hide();
	var groupId = $("#selectActionSubGroup").val();
	if(groupId == 0){
		var vehicleId = $('#multiSelectVehicle');
		vehicleId.empty();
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
			showActionVehicle(response.groupMapDetails);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function getActionMappingList() {
	$.ajax({
		url : "getActionMappingList",
		async : false,
		success : function(response) {
			actionMappingList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

$(document).bind('click', function(e) {
	var $clicked = $(e.target);
	if (!$clicked.parents().hasClass("dropdown"))
		$(".dropdown dd ul").hide();
});

$(".dropdown1 dt a").on('click', function(e) {
	if ($("#selectGroupId").val() == 0) {
		displayMessage("Please select Group");
		return false;	
	}
	else if($("#selectActionSubGroup").val() == 0){
		displayMessage("Please select Subgroup");
		return false;
	}
	else{
		$(".dropdown1 dd ul").slideToggle('fast');
	}
});

$(".dropdown1 dd ul li a").on('click', function() {
	$(".dropdown1 dd ul").hide();
});

$(".dropdown2 dt a").on('click', function(e) {
	$(".dropdown2 dd ul").slideToggle('fast');
});

$(".dropdown2 dd ul li a").on('click', function() {
	$(".dropdown2 dd ul").hide();
});

$(".dropdown3 dt a").on('click', function(e) {
	$(".dropdown3 dd ul").slideToggle('fast');
});

$(".dropdown3 dd ul li a").on('click', function() {
	$(".dropdown3 dd ul").hide();
});

$(".dropdown4 dt a").on('click', function(e) {
	$(".dropdown4 dd ul").slideToggle('fast');
});

$(".dropdown4 dd ul li a").on('click', function() {
	$(".dropdown4 dd ul").hide();
});

function showActionVehicle(vehicles) {
	var vehicleId = $('#multiSelectVehicle');
	vehicleId.empty();
	vehicleId
			.append($('<li></li>')
					.html(
							'<input type="checkbox" onclick="actionSelectAll(this)" class="vehicleCheck" id="actionVehicleListAllId" style="margin-right:5px;" name="actionVehicleList" value="0" />All'));
	if (vehicles != undefined && vehicles.length > 0) {
		$
				.each(
						vehicles,
						function(i) {
							var vehicle = vehicles[i];
							vehicleId
									.append($('<li></li>')
											.html(
													'<input type="checkbox" style="margin-right:5px;" class="vehicleCheck" name="actionVehicleList" value="'
															+ vehicle.vehicle.id
															+ '" />'
															+ vehicle.vehicle.vehicleCode+"-"+vehicle.vehicle.vehicleNumber.toUpperCase()));
						});
	}
}

function showActionGroup(List, fieldId, fieldText) {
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

function showActionOwner(actionList) {
	var actionId = $('#selectActionOwner');
	actionId.empty();
	actionId.append($('<li></li>')
					.html(
							'<input type="checkbox" onclick="actionSelectAll(this)" id="actionListAllId" class="actionOwnerCheck" style="margin-right:5px;" name="actionList" value="0" />All'));
	if (actionList != undefined && actionList.length > 0) {
		$.each(actionList, function(i) {
			var action = actionList[i];
			actionId.append($('<li></li>').html(
					'<input type="checkbox" style="margin-right:5px;" class="actionOwnerCheck" name="actionList" value="'
							+ action.id + '" />' + action.name));

		});
	}
}

function showAlertType(alertTypesList) {
	var actionId = $('#selectAlertType');
	actionId.empty();
	actionId
			.append($('<li></li>')
					.html(
							'<input type="checkbox" onclick="actionSelectAll(this)" id="actionAlertAllId" class="alertTypeCheck" style="margin-right:5px;" name="actionAlert" value="0" />All'));
	if (alertTypesList != undefined && alertTypesList.length > 0) {
		$.each(alertTypesList, function(i) {
			var action = alertTypesList[i];
			actionId.append($('<li></li>').html(
					'<input type="checkbox" style="margin-right:5px;" class="alertTypeCheck" name="actionAlert" value="'
							+ action.id + '" />' + action.name));

		});
	}
}

function showAlert(alertList) {
	var actionId = $('#selectActionType');
	actionId.empty();
	actionId
			.append($('<li></li>')
					.html(
							'<input type="checkbox" onclick="actionSelectAll(this)" id="actionPlanAllId" class="alertCheck" style="margin-right:5px;" name="actionPlan" value="0" />All'));
	if (alertList != undefined && alertList.length > 0) {
		$.each(alertList, function(i) {
			var action = alertList[i];
			actionId.append($('<li></li>').html(
					'<input type="checkbox" style="margin-right:5px;" name="actionPlan" class="alertCheck" value="'
							+ action.id + '" />' + action.actionType));

		});
	}
}

$('#actionMappingTable').on('click', '[name="editActionMapping"]', function() {
	populateActionMapping(this);
});

$('#actionMappingTable').on('click', '[name="deleteActionMapping"]',
		function() {
			manageActionMapping(this);
		});

$("#createActionMapping,#updateActionMapping").click(function() {
	manageActionMapping(this);
});

$('#multiSelectVehicle').on('click', '[name="actionVehicleList"]', function() {
	selectDropDownList(this);
});

$('#selectActionOwner').on('click', '[name="actionList"]', function() {
	selectDropDownList(this);
});

$('#selectAlertType').on('click', '[name="actionAlert"]', function() {
	selectDropDownList(this);
});

$('#selectActionType').on('click', '[name="actionPlan"]', function() {
	selectDropDownList(this);
});

function selectDropDownList(target) {
	if ($(target).val() == 0)
		actionSelectAll(target);
	else
		actionUnSelectAll(target);

}
function actionSelectAll(target) {

	if ($(target).attr("name") == "actionVehicleList") {
		if (false == $(target).prop("checked")) {
			$("input[name='" + $(target).attr("name") + "']").prop('checked',
					false);
			$("#vehicleCheckId").removeClass("highlight");
			$("#vehicleCheckId").text("Select Vehicle");
		} else{
			$("input[name='" + $(target).attr("name") + "']").prop("checked",
					true);
			$("#vehicleCheckId").addClass("highlight");
			$("#vehicleCheckId").text("Vehicle Selected");
		}
	}

	if ($(target).attr("name") == "actionList") {
		if (false == $(target).prop("checked")) {
			$("input[name='" + $(target).attr("name") + "']").prop('checked',
					false);
		} else
			$("input[name='" + $(target).attr("name") + "']").prop("checked",
					true);

	}

	if ($(target).attr("name") == "actionAlert") {
		if (false == $(target).prop("checked")) {
			$("input[name='" + $(target).attr("name") + "']").prop('checked',
					false);
		} else{
			$("input[name='" + $(target).attr("name") + "']").prop("checked",
					true);
		}
	}
	
	if ($(target).attr("name") == "actionPlan") {
		if (false == $(target).prop("checked")) {
			$("input[name='" + $(target).attr("name") + "']").prop('checked',
					false);
		} else
			$("input[name='" + $(target).attr("name") + "']").prop("checked",
					true);

	}
}

function actionUnSelectAll(target) {
	if ($(target).attr("name") == "actionVehicleList") {
		$("input[name='actionVehicleList']").each(function() {
			if ($(this).val() == 0) {
				$(this).prop("checked", false);
				$("#vehicleCheckId").removeClass("highlight");
				$("#vehicleCheckId").text("Select Vehicle");
			}
			else{
				var nothingSelected = true;
				var allChecked = true;
				var checkboxes = document.getElementsByName("actionVehicleList");
				for (var i = 1; i < checkboxes.length; i++) {
					if (!checkboxes[i].checked) {
						allChecked = false;
					}
					if (checkboxes[i].checked) {
						nothingSelected = false;
					}
				}
				if(allChecked){
					document.getElementById("actionVehicleListAllId").checked = true;
				}
				$("#vehicleCheckId").text("Vehicle Selected");
				$("#vehicleCheckId").addClass("highlight");
				if(nothingSelected){
					$("#vehicleCheckId").removeClass("highlight");
					$("#vehicleCheckId").text("Select Vehicle");
				}
					
			}
		});
	}
	
	if ($(target).attr("name") == "actionList") {
		$("input[name='actionList']").each(function() {
			if ($(this).val() == 0) {
				$(this).prop("checked", false);
			}
			else{
				var allChecked = true;
				var checkboxes = document.getElementsByName("actionList");
				for (var i = 1; i < checkboxes.length; i++) {
					if (!checkboxes[i].checked) {
						allChecked = false;
					}
				}
				if(allChecked){
					document.getElementById("actionListAllId").checked = true;
				}
			}
		});
	}
	
	if ($(target).attr("name") == "actionAlert") {
		$("input[name='actionAlert']").each(function() {
			if ($(this).val() == 0) {
				$(this).prop("checked", false);
			}
			else{
				var allChecked = true;
				var checkboxes = document.getElementsByName("actionAlert");
				for (var i = 1; i < checkboxes.length; i++) {
					if (!checkboxes[i].checked) {
						allChecked = false;
					}
				}
				if(allChecked){
					document.getElementById("actionAlertAllId").checked = true;
				}
			}
		});
	}
	
	if ($(target).attr("name") == "actionPlan") {
		$("input[name='actionPlan']").each(function() {
			if ($(this).val() == 0) {
				$(this).prop("checked", false);
			}
			else{
				var allChecked = true;
				var checkboxes = document.getElementsByName("actionPlan");
				for (var i = 1; i < checkboxes.length; i++) {
					if (!checkboxes[i].checked) {
						allChecked = false;
					}
				}
				if(allChecked){
					document.getElementById("actionPlanAllId").checked = true;
				}
			}
		});
	}
}

function actionMappingList(actionList) {
	var URL = $('#fullURL').val();
	var actionMappingArray = new Array();
	if (actionList != undefined && actionList.length > 0) {
		$.each(actionList, function(i) {
			var actionListObject = actionList[i];
			var vehicleCode = "";
			var vehicleCodes = "";

			$.each(actionListObject.actionMapVehicles, function(j) {
				var vehicleDetails = actionListObject.actionMapVehicles[j];
				if(parseInt(vehicleDetails.vehicle.deleted) != 1){
					vehicleCode += vehicleDetails.vehicle.vehicleCode+"-"+vehicleDetails.vehicle.vehicleNumber.toUpperCase();;
					vehicleCodes += vehicleDetails.vehicle.id;
					if (actionListObject.actionMapVehicles.length > (j + 1)) {
						vehicleCode += ",";
						vehicleCodes += ",";
					}
				}
			});

			var actionName = "";
			var actionNames = "";

			$.each(actionListObject.actionMapActions, function(k) {
				var actionDetails = actionListObject.actionMapActions[k];
				actionName += actionDetails.action.name;
				actionNames += actionDetails.action.id;
				if (actionListObject.actionMapActions.length > (k + 1)) {
					actionName += ",";
					actionNames += ",";
				}
			});

			var action = "";
			var actions = "";

			$.each(actionListObject.actionMapAlerts, function(l) {
				var alertDetails = actionListObject.actionMapAlerts[l];
				action += alertDetails.alert.actionType;
				actions += alertDetails.alert.id;
				if (actionListObject.actionMapAlerts.length > (l + 1)) {
					action += ",";
					actions += ",";
				}
			});

			var actionType = "";
			var actionTypes = "";

			$.each(actionListObject.actionMapAlertTypes, function(m) {
				var alertTypeDetails = actionListObject.actionMapAlertTypes[m];
				actionType += alertTypeDetails.alertType.name;
				actionTypes += alertTypeDetails.alertType.id;
				if (actionListObject.actionMapAlertTypes.length > (m + 1)) {
					actionType += ",";
					actionTypes += ",";
				}
			});

			var editImg = $('<img>');
			editImg.attr('src', URL + '/resources/resources/images/edit.png');
			editImg.attr('id', actionListObject.actionMapId + "edit");
			editImg.attr('name', 'editActionMapping');
			editImg.attr('vehicleCodes', vehicleCodes);
			editImg.attr('actionNames', actionNames);
			editImg.attr('actions', actions);
			editImg.attr('actionTypes', actionTypes);
			editImg.attr('style', 'cursor: pointer');
			editImg.attr('onmouseover', 'bigImg(this)');
    		editImg.attr('onmouseout', 'normalImg(this)');

			var statusImg = $('<img>');
			statusImg.attr('src', URL+ '/resources/resources/images/delete.png');
			statusImg.attr('name', 'deleteActionMapping');
			statusImg.attr('id', actionListObject.actionMapId + "activate");
			statusImg.attr('vehicleCodes', vehicleCodes);
			statusImg.attr('actionNames', actionNames);
			statusImg.attr('actions', actions);
			statusImg.attr('actionTypes', actionTypes);
			statusImg.attr('style', 'cursor: pointer');
			statusImg.attr('onmouseover', 'bigImg(this)');
        	statusImg.attr('onmouseout', 'normalImg(this)');

        	if(vehicleCode.trim() != ""){
        		actionMappingArray.push([ actionListObject.subGroup.group.groupName, actionListObject.subGroup.subGroupName,
					vehicleCode,actionName , actionType,action, editImg.prop('outerHTML'),
					statusImg.prop('outerHTML') ]);
        	}
		});
	}
	$('#actionMappingTable').DataTable({
		data : actionMappingArray,
		destroy : true,
		columns : [ {
			title : "Group"
		},{
			title : "SubGroup"
		}, {
			title : "Vehicles"
		}, {
			title : "Action Owner"
		}, {
			title : "Alert Type"
		}, {
			title : "Alert"
		}, {
			title : "Edit"
		}, {
			title : "Delete"
		} ]
	});
}

function manageActionMapping(target) {
	var actionMappingId = $("#actionMappingId").val();
	var URL = $("#fullURL").val();
	var selectGroup = $("#selectGroupId").val();
	var selectSubgroup = $("#selectActionSubGroup").val();
	var selectVehicle = "";
	var selectAction = "";
	var selectAlert = "";
	var selectActionType = "";
	var selectVehicleoption = [];
	var selectActionoption = [];
	var selectAlertoption = [];
	var selectActionTypeoption = [];

	$('#multiSelectVehicle :checked').each(function(i, checked) {
		selectVehicleoption[i] = $(checked).val();
	});

	$.each(selectVehicleoption, function(index, value) {
		if (value != 0) {
			selectVehicle += value;
			if (selectVehicleoption.length > (index + 1))
				selectVehicle += ",";
		}
	});

	$('#selectActionOwner :checked').each(function(i, checked) {
		selectActionoption[i] = $(checked).val();
	});

	$.each(selectActionoption, function(index, value) {
		if (value != 0) {
			selectAction += value;
			if (selectActionoption.length > (index + 1))
				selectAction += ",";
		}
	});

	$('#selectActionType :checked').each(function(i, checked) {
		selectAlertoption[i] = $(checked).val();
	});

	$.each(selectAlertoption, function(index, value) {
		if (value != 0) {
			selectAlert += value;
			if (selectAlertoption.length > (index + 1))
				selectAlert += ",";
		}
	});

	$('#selectAlertType :checked').each(function(i, checked) {
		selectActionTypeoption[i] = $(checked).val();
	});

	$.each(selectActionTypeoption, function(index, value) {
		if (value != 0) {
			selectActionType += value;
			if (selectActionTypeoption.length > (index + 1))
				selectActionType += ",";
		}
	});

	var method = "POST";
	var url = "insertActionMapping";
	var deleted = 0;

	if (target.name == "deleteActionMapping") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			actionMappingId = target.id.replace(/disable|edit|activate/g, "");
			selectGroupId = $(target).closest("tr").find('td:eq(0)').text();
	
			selectGroup = $("#selectGroupId option").filter(function() {
				return $(this).text() == selectGroupId;
			}).first().attr("value");
	
			selectVehicle = $(target).attr("vehicleCodes");
			selectAction = $(target).attr("actionNames");
			selectAlert = $(target).attr("actions");
			selectActionType = $(target).attr("actionTypes");
	
			deleted = 1;
			url = "deleteActionMapping";
		}else{
			return false;
		}
	} else if (target.id == "updateActionMapping") {
		url = "updateActionMapping";
	}
	if (target.name != "deleteActionMapping") {
		if(selectGroup.trim() == "0"){
			displayMessage("Group must be selected");
			return false;
		}
		if(selectSubgroup.trim() == "0"){
			displayMessage("Subgroup must be selected");
			return false;
		}
		if(selectVehicle.trim() == ""){
			displayMessage("Vehicle must be selected");
			return false;
		}
		if(selectAction.trim() == ""){
			displayMessage("Action owner must be selected");
			return false;
		}
		if(selectActionType.trim() == ""){
			displayMessage("Alert Type must be selected");
			return false;
		}
		if(selectAlert.trim() == ""){
			displayMessage("Alert must be selected");
			return false;
		}
	}
	var actionMapVehicles = new Array();
	var vehicleId = selectVehicle.split(",");
	$.each(vehicleId, function(i) {
		var vehicle = {
			"id" : vehicleId[i]
		}
		var actionMapVehicle = {
			"id" : 0,
			"vehicle" : vehicle
		}
		actionMapVehicles.push(actionMapVehicle);
	});
	var actionMapActions = new Array();
	var actionId = selectAction.split(",");
	$.each(actionId, function(i) {
		var action = {
			"id" : actionId[i]
		}
		var actionMapAction = {
			"id" : 0,
			"action" : action
		}
		actionMapActions.push(actionMapAction);
	});
	var actionMapAlerts = new Array();
	var alertId = selectAlert.split(",");
	$.each(alertId, function(i) {
		var alert = {
			"id" : alertId[i]
		}
		var actionMapAlert = {
			"id" : 0,
			"alert" : alert
		}
		actionMapAlerts.push(actionMapAlert);
	});
	var actionMapAlertTypes = new Array();
	var actionTypeId = selectActionType.split(",");
	$.each(actionTypeId, function(i) {
		var alertType = {
			"id" : actionTypeId[i]
		}
		var actionMapAlertType = {
			"id" : 0,
			"alertType" : alertType
		}
		actionMapAlertTypes.push(actionMapAlertType);
	});

	var subGroup = {
		"id" : selectSubgroup
	}
	var input = {
		"actionMapId" : actionMappingId,
		"subGroup" : subGroup,
		"actionMapVehicles" : actionMapVehicles,
		"actionMapActions" : actionMapActions,
		"actionMapAlerts" : actionMapAlerts,
		"actionMapAlertTypes" : actionMapAlertTypes,
		"deleted" : deleted
	};
	sendRequest(url, input, method,"actionMappingResponseView");
}

function actionMappingResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearActionMapping();
		getActionMappingList();
	}
	displayMessage(response.result);
}

function populateActionMapping(target) {
	clearActionMapping();
	$("input[name='actionVehicleList']").prop('checked', false);
	$("#actionMappingId").val(target.id.replace(/disable|edit|activate/g, ""));
	
	var selectGroupValue = $(target).closest("tr").find('td:eq(0)').text();
	var selectGroup = $("#selectGroupId option").filter(function() {
		return $(this).text() == selectGroupValue;
	}).first().attr("value");
	
	$("#selectGroupId").val(selectGroup);
	getSubGroupForGroup(selectGroup);
	
	var selectSubGroupValue = $(target).closest("tr").find('td:eq(1)').text();
	var selectSubGroup = $("#selectActionSubGroup option").filter(function() {
		return $(this).text() == selectSubGroupValue;
	}).first().attr("value");
	
	$("#selectActionSubGroup").val(selectSubGroup);
	getVehicleForGroup(selectSubGroup);
	
	var vehicleIds = $(target).attr("vehicleCodes");
	var vehicleId = vehicleIds.split(",");
	$.each(vehicleId, function(i) {
		$("input[name='actionVehicleList']").each(function() {
			if ($(this).val() == vehicleId[i])
				$(this).prop("checked", true);
		});
	});

	var actionOwnerIds = $(target).attr("actionNames");
	var actionOwnerId = actionOwnerIds.split(",");
	$.each(actionOwnerId, function(i) {
		$("input[name='actionList']").each(function() {
			if ($(this).val() == actionOwnerId[i])
				$(this).prop("checked", true);
		});
	});
	
	var actionIds = $(target).attr("actions");
	var actionId = actionIds.split(",");
	$.each(actionId, function(i) {
		$("input[name='actionPlan']").each(function() {
			if ($(this).val() == actionId[i])
				$(this).prop("checked", true);
		});
	});
	
	var alertTypeIds = $(target).attr("actionTypes");
	var alertTypeId = alertTypeIds.split(",");
	$.each(alertTypeId, function(i) {
		$("input[name='actionAlert']").each(function() {
			if ($(this).val() == alertTypeId[i])
				$(this).prop("checked", true);
		});
	});
	$("#vehicleCheckId").addClass("highlight");
	$("#vehicleCheckId").text("Vehicle Selected");
	
	var allChecked = true;
	var checkboxes = document.getElementsByName("actionVehicleList");
	for (var i = 1; i < checkboxes.length; i++) {
		if (!checkboxes[i].checked) {
			allChecked = false;
		}
	}
	if(allChecked){
		document.getElementById("actionVehicleListAllId").checked = true;
	}
	
	var allChecked = true;
	var checkboxes = document.getElementsByName("actionList");
	for (var i = 1; i < checkboxes.length; i++) {
		if (!checkboxes[i].checked) {
			allChecked = false;
		}
	}
	if(allChecked){
		document.getElementById("actionListAllId").checked = true;
	}
	
	var allChecked = true;
	var checkboxes = document.getElementsByName("actionAlert");
	for (var i = 1; i < checkboxes.length; i++) {
		if (!checkboxes[i].checked) {
			allChecked = false;
		}
	}
	if(allChecked){
		document.getElementById("actionAlertAllId").checked = true;
	}
	
	var allChecked = true;
	var checkboxes = document.getElementsByName("actionPlan");
	for (var i = 1; i < checkboxes.length; i++) {
		if (!checkboxes[i].checked) {
			allChecked = false;
		}
	}
	if(allChecked){
		document.getElementById("actionPlanAllId").checked = true;
	}
	
	$("#actionOwnerCheckId").addClass("highlight");
	$("#actionOwnerCheckId").text("Action Owner Selected");
	
	$("#alertTypeCheckId").addClass("highlight");
	$("#alertTypeCheckId").text("Action Type Selected");
	
	$("#alertCheckId").addClass("highlight");
	$("#alertCheckId").text("Alert Selected");
	
	$("#createActionMapping").hide();
	$("#updateActionMapping").show();
}

function clearActionMapping() {
	displayMessage(""); 
	$("#selectGroupId").val("0");
	$("#selectActionSubGroup").val("0");
	$("#selectActionSubGroup").empty();
	$("#selectActionSubGroup").append($('<option></option>').val("0").html("Select Subgroup"));
	var vehicleId = $('#multiSelectVehicle');
	vehicleId.empty();
	$("#vehicleCheckId").removeClass("highlight");
	$("#vehicleCheckId").text("Select Vehicle");
	$("input[name='actionList']").prop('checked', false);
	$("#actionOwnerCheckId").removeClass("highlight");
	$("#actionOwnerCheckId").text("Select Action Owner");
	$("input[name='actionPlan']").prop('checked', false);
	$("#alertCheckId").removeClass("highlight");
	$("#alertTypeCheckId").text("Select Action Type");
	$("input[name='actionAlert']").prop('checked', false);
	$("#alertTypeCheckId").removeClass("highlight");
	$("#alertCheckId").text("Select Alert");
	$("#createActionMapping").show();
	$("#updateActionMapping").hide();
}
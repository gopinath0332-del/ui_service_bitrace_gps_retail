$(document).ready(function() {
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
	showSosList();
	getCenterNumber();
});

function getCenterNumber(){
	$.ajax({
		url : "getCenterNumber",
		async : false,
		success : function(response) {
			$("#mob1").val(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function showSosList(){
	$.ajax({
		url : "getSoslist",
		async : false,
		success : function(response) {
			getSoslist(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  


function getSoslist(sosList){
	var URL = $('#fullURL').val();
	var sosArray = new Array();
	if(sosList != undefined && sosList.length > 0) {
    	$.each(sosList, function(i) {
    		 var sos = sosList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', sos.id+"edit");
    		 editImg.attr('name', 'editSos');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteSos');
        	 statusImg.attr('id', sos.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 var groupName = "";
        	 var subGroupName = "";
        	 
        	 $.ajax({
    			url : "getSubGroup",
    			data : "vehicleId="+sos.vehicle.id,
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
        	 
        	sosArray.push([groupName,subGroupName,sos.vehicle.vehicleCode+"-"+sos.vehicle.vehicleNumber.toUpperCase(),sos.mob1,sos.mob2,sos.mob3,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#sosTable').DataTable({
		data : sosArray,
		destroy: true,
		columns : [ {
			title : "Group"
		 },
		 {
			title : "SubGroup"
		 },
		 {
			title : "Vehicle"
		 },
		 {
			title : "Mobile Number1"
		 },
		 {
			title : "Mobile Number2"
		 },
		 {
			title : "Mobile Number3"
		 },
		 {
			title : "Edit"
		 }, 
		 {
			title : "Delete"
		}  ]
	});
}

$('#sosTable').on('click', '[name="editSos"]', function(){
	populateSos(this);
});

$('#sosTable').on('click', '[name="deleteSos"]', function(){
	manageSos(this);
});

$("#createSos,#updateSos").click(function() {
	manageSos(this);
});


function manageSos(target){
	var sosId = $("#sosId").val();
	var selectGroup = $("#selectGroup").val();
	var selectSubGroup = $("#selectSubGroup").val();
	var vehicleCode = $("#selectSosVehicle").val();
	var mob1 = $("#mob1").val();
	var mob2 = $("#mob2").val();
	var mob3 = $("#mob3").val();
	var mobilereg = /^[789]\d{9}$/;
	var URL = $("#fullURL").val();
	var method = "POST";
	var url = "insertSosNumber";
	var deleted = 0;
	
	if(target.name == "deleteSos") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			
			sosId = target.id.replace(/disable|edit|activate/g,"");
			var vehicleCodeId = $(target).closest("tr").find('td:eq(2)').text();
			vehicleCode = $("#selectSosVehicle option").filter(function() {
				return $(this).text() == vehicleCodeId;
			}).first().attr("value");
	    
			mob1 = $(target).closest("tr").find('td:eq(3)').text();
			mob2 = $(target).closest("tr").find('td:eq(4)').text();
			mob3 = $(target).closest("tr").find('td:eq(5)').text();
			
			deleted = 1;
			url = "deleteSosNumber";
		}else{
			return false;
		}
	}else if(target.id == "updateSos"){
		url = "updateSosNumber";
	}
	if(target.name != "deleteSos"){
		if($("#selectGroup").val() == 0){
			displayMessage("Group must be selected");
			return false;
		}
		if($("#selectSubGroup").val() == 0){
			displayMessage("Sub Group must be selected");
			return false;
		}
		if($("#selectSosVehicle").val() == 0){
			displayMessage("Vehicle must be selected");
			return false;
		}
		if(mob1.trim() == "" && mob2.trim() == "" && mob3.trim() == "" ){
			displayMessage("Atleast 1 Mobile Number should be configured");
			return false;
		}
		
		if(mob1.trim() != ""){
			if(mob1.trim().length != 10){
				displayMessage("Mobile Number1 Should be 10 characters only");
				return false;
			}
			if(!mobilereg.test(mob1)){
				displayMessage("Please enter valid mobile number1");
				return false;
			}
		}
		
		if(mob2.trim() != ""){
			if(mob2.trim().length != 10){
				displayMessage("Mobile Number2 Should be 10 characters only");
			}
	
			if(!mobilereg.test(mob2)){
				displayMessage("Please enter valid mobile number2");
				return false;
			}
		}
		
	    if(mob3.trim() != ""){
			if(mob3.trim().length != 10){
				displayMessage("Mobile Number3 Should be 10 characters only");
			}
			
			if(!mobilereg.test(mob3)){
				displayMessage("Please enter valid mobile number3");
				return false;
			}
	    }
	    if(mob1.trim() != "" && mob2.trim() != ""){
			if(mob1 === mob2){
				displayMessage("Mobile Number1 and Mobile Number2 should not be same");
				return false;
			}
	    }
	    if(mob1.trim() != "" && mob3.trim() != ""){
			if(mob1 === mob3){
				displayMessage("Mobile Number1 and Mobile Number3 should not be same");
				return false;
			}
	    }
	   if(mob2.trim() != "" && mob3.trim() != ""){
			if(mob2 === mob3){
				displayMessage("Mobile Number2 and Mobile Number3 should not be same");
				return false;
			}
	   }
	}
	var vehicle = {
			"id" : vehicleCode
	}
	
	var input = {
 			"id"        : sosId,	
 			"vehicle"   : vehicle,
 			"mob1"      : mob1,
 			"mob2"      : mob2,
 			"mob3"      : mob3,
 			"deleted"   : deleted
	};
	sendRequest(url, input, method,"sosResponseView");
}

function sosResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearSos();
		showSosList();
	}
	displayMessage(response.result);
}

function populateSos(target){
	$("#sosId").val(target.id.replace(/disable|edit|activate/g,""));
	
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
	var vehicleCode = $("#selectSosVehicle option").filter(function() {
		return $(this).text() == vehicleSelect;
	}).first().attr("value");
	
	var mob1 = $(target).closest("tr").find('td:eq(3)').text();
	var mob2 = $(target).closest("tr").find('td:eq(4)').text();
	var mob3 = $(target).closest("tr").find('td:eq(5)').text();
	
	$("#selectSosVehicle").val(vehicleCode);
	$("#mob1").val(mob1);
	$("#mob2").val(mob2);
	$("#mob3").val(mob3);
	$("#createSos").hide();
	$("#updateSos").show();
}

function clearSos(){
	displayMessage("");
	$("#sosId").val("0");
	$("#selectSosVehicle").val("0");
	$("#mob2").val("");
	$("#mob3").val("");
	$("#createSos").show();
	$("#updateSos").hide();
}

function clearSosSet(){
	displayMessage("");
	$("#sosId").val("0");
	$("#selectGroup").val("0");
	$("#selectSubGroup").empty(); 
	$("#selectSubGroup").append($('<option></option>').val("0").html("Select Sub-Group")); 
	$("#selectSosVehicle").empty(); 
	$("#selectSosVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
	$("#mob2").val("");
	$("#mob3").val("");
	$("#createSos").show();
	$("#updateSos").hide();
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
		$("#selectSosVehicle").empty(); 
		$("#selectSosVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
	}
	else{
		$("#selectSosVehicle").empty(); 
		$("#selectSosVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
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
		$("#selectSosVehicle").empty(); 
		$("#selectSosVehicle").append($('<option></option>').val("0").html("Select Vehicle"));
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
	var fieldId = $("#selectSosVehicle");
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
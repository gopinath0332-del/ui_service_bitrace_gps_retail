function showVehicleList(){
	$.ajax({
		url : "getVehiclelist",
		async : false,
		success : function(response) {
			getVehicleList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  

$('#vehicleTable').on('click', '[name="editVehicle"]', function(){
	populateVehicle(this);
});

$('#vehicleTable').on('click', '[name="deleteVehicle"]', function(){
	manageVehicle(this);
});

$("#createVehicle,#updateVehicle").click(function() {
	manageVehicle(this);
});

function getVehicleList(vehicleList){
	var URL = $('#fullURL').val();
	var vehicleArray = new Array();
	if(vehicleList != undefined && vehicleList.length > 0) {
    	$.each(vehicleList, function(i) {
    		 var vehicle = vehicleList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', vehicle.id+"edit");
    		 editImg.attr('name', 'editVehicle');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteVehicle');
        	 statusImg.attr('id', vehicle.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 vehicleArray.push([vehicle.vehicleCode,vehicle.vehicleType,vehicle.vehicleNumber.toUpperCase(),vehicle.vehicleSpeed,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#vehicleTable').DataTable({
		data : vehicleArray,
		destroy: true,
		columns : [{
			title : "Vehicle Name"
		 },
		 {
			title : "Vehicle Type"
		 },
		 {
			title : "Vehicle Number"
		 },
		 {
			title : "Vehicle Speed Limit"
		 },
		 {
			title : "Edit"
		 },
		 {
			title : "Delete"
		 }]
	});
}

function manageVehicle(target){
	var vehicleCode = $("#vehicleCode").val();
	var URL = $("#fullURL").val();
	var vehicleType = $("#vehicleType").val();
	var vehicleNumber = $("#vehicleNumber").val();
	var vehicleId = $("#vehicleId").val();
	var vehicleSpeed = $("#vehicleSpeed").val();
	
	var method = "POST";
	var url = "insertVehicle";
	var deleted = 0;
	
	if(target.name == "deleteVehicle") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			vehicleId = target.id.replace(/disable|edit|activate/g,"");
			vehicleCode = $(target).closest("tr").find('td:eq(0)').text();
			vehicleType = $(target).closest("tr").find('td:eq(1)').text();
			vehicleNumber = $(target).closest("tr").find('td:eq(2)').text();
			
			deleted = 1;
			url = "deleteVehicle";
		}else{
			return false;
		}
	}else if(target.id == "updateVehicle"){
		url = "updateVehicle";
	}
	if(target.name != "deleteVehicle"){
		var specialChars = /^[A-Za-z\d\s]+$/;
		var alphanum = /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9\s]+)$/;
		var numbersOnly = /^\d+$/;
		
		if(vehicleCode.trim() == ""){
			displayMessage("Vehicle Name must be filled");
			return false;
		}
		if(vehicleCode.trim().length > 40){
			displayMessage("Vehicle Name Should be less than 40 character");
			return false;
		}
		if(!specialChars.test(vehicleCode)) {
			displayMessage('Special Characters not allowed in Vehicle Name');
	        return false;
	    }
		if(vehicleType.trim() == ""){
			displayMessage("Vehicle Type must be filled");
			return false;
		}
		if(vehicleType.trim().length > 40){
			displayMessage("Vehicle Type Should be less than 40 characters");
			return false;
		}
	    if(vehicleType.trim().length < 2 ){
	    	displayMessage("Vehicle Type Should be greater than 2 characters");
	    	return false;
		}
	    if(!specialChars.test(vehicleType)) {
			displayMessage('Special Characters not allowed in Vehicle Type');
	        return false;
	    }
	    if(vehicleNumber.trim() == ""){
			displayMessage("Vehicle Number must be filled");
			return false;
		}
	    if(vehicleNumber.trim().length < 10){
			displayMessage("Vehicle Number should be minimum of 10 characters");
			return false;
		}
	    if(vehicleNumber.trim().length > 15){
			displayMessage("Vehicle Number should be maximum of 15 characters");
			return false;
		}
	    if(!alphanum.test(vehicleNumber)) {
			displayMessage('Only alphanumeric allowed in Vehicle Number');
	        return false;
	    }
	    if(vehicleSpeed.trim() == ""){
			displayMessage("Vehicle Speed must be filled");
			return false;
		}
	    if(vehicleSpeed.trim().length > 3){
			displayMessage("Vehicle Speed should be maximum of 3 characters");
			return false;
		}
	    if(!numbersOnly.test(vehicleSpeed)) {
			displayMessage('Please enter numbers only');
	        return false;
	    }
	}
	var engineStatus = 1;
	var input = {
 			"id" : vehicleId,	
 			"vehicleCode"   : vehicleCode.trim(),
 			"vehicleType"   : vehicleType, 
 			"vehicleNumber" :vehicleNumber.trim(),
 			"vehicleSpeed"  :vehicleSpeed.trim(),
 			"engineStatus"  :engineStatus,
 			"deleted" : deleted
	};
	sendRequest(url, input, method,"vehicleResponseView");
}

$("#vehicleSpeed").keypress(function(e) {
	if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
		displayMessage("Please enter numbers only ");
		return false;
	}
});

function vehicleResponseView(response){
	if(response.result.indexOf("success")  !== -1){
		clearFields();
		showVehicleList();
	}
	displayMessage(response.result);
}

function populateVehicle(target){
	$("#vehicleId").val(target.id.replace(/disable|edit|activate/g,""));
	var vehicleCode = $(target).closest("tr").find('td:eq(0)').text();
	var vehicleType = $(target).closest("tr").find('td:eq(1)').text();
	var vehicleNumber = $(target).closest("tr").find('td:eq(2)').text();
	var vehicleSpeed = $(target).closest("tr").find('td:eq(3)').text();
	
	$("#vehicleCode").val(vehicleCode);
	$("#vehicleType").val(vehicleType);
	$("#vehicleNumber").val(vehicleNumber);
	$("#vehicleSpeed").val(vehicleSpeed);
	
	$("#createVehicle").hide();
	$("#updateVehicle").show();
	$("#clearVehicle").show();
}

function clearFields(){
	displayMessage("");
	$("#vehicleId").val("0");
	$("#vehicleCode").val("");
	$("#vehicleType").val("");
	$("#vehicleNumber").val("");
	$("#vehicleSpeed").val("");
	$("#createVehicle").show();
	$("#updateVehicle").hide();
}
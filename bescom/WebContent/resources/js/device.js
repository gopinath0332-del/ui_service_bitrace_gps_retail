function showDeviceList(){
	$.ajax({
		url : "getDeviceList",
		async : false,
		success : function(response) {
			deviceList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  

$('#deviceTable').on('click', '[name="editDevice"]', function(){
	populateDevice(this);
});

$('#deviceTable').on('click', '[name="deleteDevice"]', function(){
	manageDevice(this);
});

$("#createDevice,#updateDevice").click(function() {
	manageDevice(this);
});

function deviceList(deviceList){
	var URL = $('#fullURL').val();
	var deviceArray = new Array();
	if(deviceList != undefined && deviceList.length > 0) {
    	$.each(deviceList, function(i) {
    		 var device = deviceList[i];
    		 
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', device.id+"edit");
    		 editImg.attr('name', 'editDevice');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteDevice');
        	 statusImg.attr('id', device.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 deviceArray.push([device.deviceType,device.deviceMobileNumber,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#deviceTable').DataTable({	
		data : deviceArray,
		destroy: true,
		columns : [ {
			title : "Device Id"
		},{
			title : "SIM Number"
		},
	    {
			title : "Edit"
		}, 
		{
			title : "Delete"
		}  ]
	});
}

function manageDevice(target){
	var deviceId = $("#deviceId").val();
	var URL = $("#fullURL").val();
	var device = $("#device").val();
	var deviceMobileNumber = $("#deviceNumber").val();
	var mobilereg = /^[789]\d{9}$/;
	
	var method = "POST";
	var url = "insertDevice";
	var deleted = 0;
	
	if(target.name == "deleteDevice") {
		var result = confirm("Are you sure you want delete?");
		if (result == true) {
			deviceId = target.id.replace(/disable|edit|activate/g,"");
			device = $(target).closest("tr").find('td:eq(0)').text();
			deviceMobileNumber = $(target).closest("tr").find('td:eq(0)').text();
				
			deleted = 1;
			url = "deleteDevice";
		}else{
			return false;
		}
	} else if (target.id == "updateDevice") {
		url = "updateDevice";
	}
	if (target.name != "deleteDevice") {
		if (device.trim() == "") {
			displayMessage("Device Id Must be filled");
			return false;
		}
		if (device.trim().length < 2) {
			displayMessage("Device Id Should be greater than 2 characters");
			return false;
		}
		if (device.trim().length > 25) {
			displayMessage("Device Id Should be less than 25 characters");
			return false;
		}
		if (deviceMobileNumber.trim() == "") {
			displayMessage("SIM Number must be filled");
			return false;
		}
		if (deviceMobileNumber.trim().length !=  10) {
			displayMessage("SIM Number should be 10 Characters only");
			return false;
		}
		if (!mobilereg.test(deviceMobileNumber)) {
			displayMessage("Please enter valid SIM number");
			return false;
		}
	}
	var deviceModel = {
			"id":""
	}
	var input = {
 			"id" : deviceId,	
 			"deviceType" : device.trim(), 
 			"deleted" : deleted,
 			"deviceModel":deviceModel,
 			"deviceMobileNumber":deviceMobileNumber
	};
	sendRequest(url, input, method,"deviceResponseView");
}

function deviceResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearDevice();
		showDeviceList();
	}
	displayMessage(response.result);
}

function populateDevice(target){
	$("#deviceId").val(target.id.replace(/disable|edit|activate/g,""));
	var device = $(target).closest("tr").find('td:eq(0)').text();
	var deviceMobileNumber = $(target).closest("tr").find('td:eq(1)').text();
	$("#device").val(device);
	$("#deviceNumber").val(deviceMobileNumber);
	$("#createDevice").hide();
	$("#updateDevice").show();  
}

$("#device").keypress(function(e) {
	if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
		displayMessage("Please enter numbers only ");
		return false;
	}
});

function clearDevice(){
	displayMessage("");
	$("#deviceId").val("0");
	$("#device").val("");
	$("#deviceNumber").val("");
	$("#createDevice").show();
	$("#updateDevice").hide();
}
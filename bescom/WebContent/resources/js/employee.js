function showEmployeeList(){
	$.ajax({
		url : "getEmployeeList",
		async : false,
		success : function(response) {
			employeeList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  

$('#employeeTable').on('click', '[name="editEmp"]', function(){
	populateEmp(this);
});

$('#employeeTable').on('click', '[name="deleteEmp"]', function(){
	manageEmployee(this);
});

$("#createEmp,#updateEmp").click(function() {
	manageEmployee(this);
});


function employeeList(empList){
	var URL = $('#fullURL').val();
	var empArray = new Array();
	if(empList != undefined && empList.length > 0) {
    	$.each(empList, function(i) {
    		 var employee = empList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', employee.id+"edit");
    		 editImg.attr('name', 'editEmp');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteEmp');
        	 statusImg.attr('id', employee.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 if(employee.employeeCode == "")
        		 employee.employeeCode = "-";
        	 if(employee.licenseId == "")
        		 employee.licenseId = "-";
        		 
        	 empArray.push([employee.employeeName,employee.employeeCode.toUpperCase(),employee.licenseId.toUpperCase(),editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#employeeTable').DataTable({
		data : empArray,
		destroy: true,
		columns : [ {
			title : "Employee Name"
		 },
		 {
			title : "Employee Code"
		 },
		 {
			title : "Driving License No."
		 },
		 {
			title : "Edit"
		 }, 
		 {
			title : "Delete"
		 }  ]
	});
}

function manageEmployee(target){
	var employeeName = $("#employeeName").val();
	var URL = $("#fullURL").val();
	var employeeId = $("#employeeId").val();
	var employeeCode = $("#employeeCode").val();
	var licenseId = $("#licenseId").val();
	
	var method = "POST";
	var url = "insertEmployee";
	var deleted = 0;
	
	if(target.name == "deleteEmp") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			employeeId = target.id.replace(/disable|edit|activate/g,"");
			employeeName = $(target).closest("tr").find('td:eq(0)').text();
			employeeCode = $(target).closest("tr").find('td:eq(1)').text();
			licenseId = $(target).closest("tr").find('td:eq(2)').text();
			
			deleted = 1;
			url = "deleteEmployee";
		}else{
			return false;
		}
	}else if(target.id == "updateEmp"){
		url = "updateEmployee";
	}
	if(target.name != "deleteEmp"){
		var alphabetsOnly = /^[a-zA-Z\s]*$/; 
		var specialChars = /^[A-Za-z\d\s]+$/;
		var alphanum = /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/;
		
		if(employeeName.trim() == ""){
			displayMessage("Employee Name must be filled");
			return false;
		}
		if(employeeName.trim().length < 3){
			displayMessage("Employee Name should be greater than 3 characters");
			return false;
		}
		if(employeeName.trim().length > 40){
			displayMessage("Employee Name should be less than 40 characters");
			return false;
		}
		if(!alphabetsOnly.test(employeeName)) {
			displayMessage('Alphabets only allowed in Employee Name');
	        return false;
	    }
		
		if(licenseId.trim() != ""){
			if(licenseId.trim().length < 15){
				displayMessage("Driving License Number should be minimum of 15 characters");
				return false;
			}
			if(!alphanum.test(licenseId)){
				displayMessage('Only alphanumeric allowed in Driving License Number');
				return false;
			}
			
		}
		if(employeeCode.trim() != ""){
			if(employeeCode.trim().length > 16){
				displayMessage("Employee Code should be less than 16 characters");
				return false;
			}
			if(!alphanum.test(employeeCode)){
				displayMessage('Only alphanumeric allowed in Employee Code');
				return false;
			}
		}
	}
	
	var input = {
 			"id" : employeeId,	
 			"employeeName" : employeeName,
 			"employeeCode" : employeeCode, 
 			"licenseId"    : licenseId,
 			"deleted"      : deleted
	};
	sendRequest(url, input, method,"empResponseView");
}

function empResponseView(response){
	if(response.result.indexOf("success")  !== -1){
		clearEmp();
		showEmployeeList();
	}
	displayMessage(response.result);
}

function populateEmp(target){
	$("#employeeId").val(target.id.replace(/disable|edit|activate/g,""));
	var employeeName = $(target).closest("tr").find('td:eq(0)').text();
	var employeeCode = $(target).closest("tr").find('td:eq(1)').text();
	var licenseId = $(target).closest("tr").find('td:eq(2)').text();
	
	 if(employeeCode == "-")
		 employeeCode = "";
	 if(licenseId == "-")
		 licenseId = "";
	 
	$("#employeeName").val(employeeName);
	$("#employeeCode").val(employeeCode);
	$("#licenseId").val(licenseId);
	
	$("#createEmp").hide();
	$("#updateEmp").show();  
	$("#clearEmp").show();
}

function clearEmp(){
	displayMessage("");
	$("#employeeId").val("0");
	$("#employeeName").val("");
	$("#employeeCode").val("");
	$("#licenseId").val("");
	
	$("#createEmp").show();
	$("#updateEmp").hide();
}
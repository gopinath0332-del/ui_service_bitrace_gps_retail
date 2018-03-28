function showActionList(){
	$.ajax({
		url : "getActionlist",
		async : false,
		success : function(response) {
			getActionList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}  

$('#actionTable').on('click', '[name="editAction"]', function(){
	populateAction(this);
});

$('#actionTable').on('click', '[name="deleteAction"]', function(){
	manageAction(this);
});

$("#createAction,#updateAction").click(function() {
	manageAction(this);
});

function getActionList(actionList){
	var URL = $('#fullURL').val();
	var actionArray = new Array();
	if(actionList != undefined && actionList.length > 0) {
    	$.each(actionList, function(i) {
    		 var action = actionList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', action.id+"edit");
    		 editImg.attr('name', 'editAction');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteAction');
        	 statusImg.attr('id', action.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 actionArray.push([action.name,action.mobile,action.emailId,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#actionTable').DataTable({
		data : actionArray,
		destroy: true,
		columns : [ {
			title : "Action Employee"
		 },
		 {
			title : "Mobile Number"
		 },
		 {
			title : "Email Id"
		 },
		 {
			title : "Edit"
		 }, 
		 {
			title : "Delete"
		}  ]
	});
}

function manageAction(target){
	var actionEmployee = $("#actionEmployee").val();
	var actionId = $("#actionId").val();
	var URL = $("#fullURL").val();
	var mobile = $("#mobile").val();
	var email = $("#email").val();
	var mobilereg = /^[789]\d{9}$/;
	var emailReg = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,5}\b$/i;
	var specialChars = /^[A-Za-z\d\s]+$/;
	var method = "POST";
	var url = "insertAction";
	var deleted = 0;
	
	if(target.name == "deleteAction") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			actionId = target.id.replace(/disable|edit|activate/g,"");
			actionEmployee = $(target).closest("tr").find('td:eq(0)').text();
			mobile = $(target).closest("tr").find('td:eq(1)').text();
			email = $(target).closest("tr").find('td:eq(2)').text();
			
			deleted = 1;
			url = "deleteAction";
		}else{
			return false;
		}
	}else if(target.id == "updateAction"){
		url = "updateAction";
	}
	if(target.name != "deleteAction"){
		if(actionEmployee.trim() == ""){
			displayMessage("Action Employee Name must be filled");
			return false;
		}
		if(actionEmployee.trim().length < 3){
			displayMessage("Action Employee Name should be greater than 3 characters");
			return false;
		}
		if(actionEmployee.trim().length > 40){
			displayMessage("Action Employee Name should be less than 40 characters");
			return false;
		}
		if (!specialChars.test(actionEmployee)) {
			displayMessage('Special characters not allowed in Action Employee');
			return false;
		}
		if(mobile.trim() == ""){
			displayMessage("Mobile Number must be filled");
			return false;
		}
		if(mobile.trim().length != 10){
			displayMessage("Please enter valid Mobile Number");
		}
		if(!mobilereg.test(mobile)){
			displayMessage("Please enter valid Mobile Number");
			return false;
		}
		if(email.trim() == ""){
			displayMessage("Email-id must be filled");
			return false;
		}
		if(email.trim().length > 40){
			displayMessage("Email-id should be less than 40 characters");
			return false;
		}
		if(!emailReg.test(email)){
			displayMessage("Please enter valid Email-Id");
			return false;
		}
	}
	var input = {
 			"id" : actionId,	
 			"name" : actionEmployee,
 			"mobile" : mobile, 
 			"emailId" :email,
 			"deleted" : deleted
	};
	sendRequest(url, input, method,"actionResponseView");
}

function actionResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearAction();
		showActionList();
	}
	displayMessage(response.result);
}

function populateAction(target){
	$("#actionId").val(target.id.replace(/disable|edit|activate/g,""));
	var actionEmployee = $(target).closest("tr").find('td:eq(0)').text();
	var mobile = $(target).closest("tr").find('td:eq(1)').text();
	var email = $(target).closest("tr").find('td:eq(2)').text();
	$("#actionEmployee").val(actionEmployee);
	$("#mobile").val(mobile);
	$("#email").val(email);
	$("#createAction").hide();
	$("#updateAction").show();
}

function clearAction(){
	displayMessage("");
	$("#actionId").val("0");
	$("#actionEmployee").val("");            
	$("#mobile").val("");
	$("#email").val("");
	$("#createAction").show();
	$("#updateAction").hide();
}
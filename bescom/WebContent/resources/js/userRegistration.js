/**
 * 
 */
function showUserList(){
	$.ajax({
		url : "getUserlist",
		async : false,
		success : function(response) {
			getUserList(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
	$.ajax({
		url : "getUserTypelist",
		async : false,
		success : function(response) {
			showUserType(response,"#selectUserType", "Select User Type");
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

$(".dropdown dt a").on('click', function() {
	$(".dropdown dd ul").slideToggle('fast');
});

$(".dropdown dd ul li a").on('click', function() {
	$(".dropdown dd ul").hide();
});

function showUserType(List, fieldId, fieldText) {

	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object.id).html(
					object.name));
		});
	}
}

function getUserList(userList){
	var URL = $('#fullURL').val();
	var userArray = new Array();
	if(userList != undefined && userList.length > 0) {
    	$.each(userList, function(i) {
    		 var user = userList[i];
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', user.id+"edit");
    		 editImg.attr('name', 'editUser');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 editImg.attr('pwd', user.password);
    		 
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteUser');
        	 statusImg.attr('id', user.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 statusImg.attr('pwd', user.password);
        	 userArray.push([user.firstName,user.lastName,user.userName,user.mobile,user.email,user.userType.name,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#userTable').DataTable({
		data : userArray,
		destroy: true,
		columns : [{
			title : "First Name"
		 },
		 {
			title : "Last Name"
		 },{
			title : "User Name"
		 },
		 {
			title : "Mobile Number"
		 },
		 {
			title : "Email Id"
		 },
		 {
			title : "User Type"
		 },
		 {
			title : "Edit"
		 }, 
		 {
			title : "Delete"
		}  ]
	});
}
$('#userTable').on('click', '[name="editUser"]', function(){
	populateUser(this);
});

$('#userTable').on('click', '[name="deleteUser"]', function(){
	manageUser(this);
});

$("#createUser,#updateUser").click(function() {
	manageUser(this);
});

function manageUser(target) {
	var URL = $('#fullURL').val();
	var userId = $("#userid").val();
	var firstName = $("#firstName").val();
	var lastName = $("#lastName").val();
	var userName = $("#username1").val();
	var email = $("#email").val();
	var password = $("#password").val();
	var confirmPassword = $("#confirmPassword").val();
	var userTypeId = $("#selectUserType").val();
	var mobile = $("#mobile").val();
	var emailReg = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,5}\b$/i;
	var mobilereg = /^[789]\d{9}$/;
	var specialChars = /^[A-Za-z\d\s]+$/;
	
	var method = "POST";
	
	var url = "insertUser";
	var deleted = 0;
	
	if(target.name == "deleteUser") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			userId = target.id.replace(/disable|edit|activate/g,"");
			firstName = $(target).closest("tr").find('td:eq(0)').text();
			lastName = $(target).closest("tr").find('td:eq(1)').text();
			userName = $(target).closest("tr").find('td:eq(2)').text();
			mobile = $(target).closest("tr").find('td:eq(3)').text();
			email = $(target).closest("tr").find('td:eq(4)').text();
			password = $(target).attr("pwd");
			console.log(password);
			
			var selectUserValue = $(target).closest("tr").find('td:eq(5)').text();
			userTypeId = $("#selectUserType option").filter(function() {
				return $(this).text() == selectUserValue;
			}).first().attr("value");
			
			deleted = 1;
			url = "deleteUser";
		}else{
			return false;
		}
	}else if(target.id == "updateUser"){
		url = "updateUser";
		password = $("#dummypass").val();
	}
	if(target.name != "deleteUser"){
		if (firstName.trim() == "") {
				displayMessage("Please enter First Name");
				return false;
		}
		if (firstName.trim().length < 3) {
				displayMessage("First Name should be greater than 3 characters");
				return false;
		}
		if (firstName.trim().length > 30) {
				displayMessage("First Name length should be less than 30 characters");
				return false;
		}
		if (!specialChars.test(firstName)) {
				displayMessage('Special Characters not allowed in First Name');
				return false;
		}
		if (lastName.trim() == "") {
				displayMessage("Please enter Last Name");
				return false;
		}
		if (lastName.trim().length < 3) {
				displayMessage("Last Name should be greater than 3 characters");
				return false;
		}
		if (lastName.trim().length > 30) {
				displayMessage("Last Name length should be less than 30 characters");
				return false;
		}
		if (!specialChars.test(lastName)) {
				displayMessage('Special Characters not allowed in Last Name');
				return false;
		}
		
		if (mobile == undefined) {
			displayMessage("Mobile field must be filled");
			return false;
		}
		if (!mobilereg.test(mobile)) {
			displayMessage("Please enter valid Mobile Number");
			return false;
		}
		if (mobile.trim().length != 10) {
			displayMessage("Mobile number should not be greater than 10 digit");
			return false;
		}
		if (email == undefined || email == "" ) {
			displayMessage("Email-id field must be filled");
			return false;
		}
		if (email.trim().length > 30) {
			displayMessage("Email-id length should be less than 30 characters");
			return false;
		}
		if (!emailReg.test(email)) {
			displayMessage("Please enter valid Email-Id");
			return false;
		}
		
		if(userTypeId == 0){
			displayMessage("User Type should be filled");
			return false;
		}
		
		if (userName.trim() == "") {
			displayMessage("Please enter User Name");
			return false;
		}
		if (userName.trim().length < 3) {
			displayMessage("User Name should be greater than 3 characters");
			return false;
		}
		if (userName.trim().length > 30) {
			displayMessage("User Name length should be less than 30 characters");
			return false;
		}
		if (!specialChars.test(userName)) {
			displayMessage('Special Characters not allowed in user name');
			return false;
		}
		
		if(target.id != "updateUser"){
			if (password == undefined) {
				displayMessage("Password field must be filled");
				return false;
			}
			if (password.trim() == "") {
				displayMessage("Password field must be filled");
				return false;
			}
			if (password.trim().length < 5) {
				displayMessage("Password length should be greater than 5 characters");
				return false;
			}
			if (password.trim().length > 30) {
				displayMessage("Password length should be less than 30 characters");
				return false;
			}
			if (confirmPassword == undefined) {
				displayMessage("Confirm Password field must be filled");
				return false;
			}
			if (confirmPassword.trim() == "") {
				displayMessage("Confirm Password field must be filled");
				return false;
			}
			if (confirmPassword.trim().length < 5) {
				displayMessage("Confirm Password length should be greater than 5 characters");
				return false;
			}
			if (confirmPassword.trim().length > 30) {
				displayMessage("Confirm Password length should be less than 30 characters");
				return false;
			}
			if (password != confirmPassword) {
				displayMessage("Password Mismatching...");
				return false;
			}
		}
		
	}
	
	var userType = {
			"id":userTypeId
	};
	var input = {
		"id" : userId,
		"firstName":firstName,
		"lastName":lastName,
		"userName" : userName,
		"email" : email,
		"password" : password,
		"mobile" : mobile,
		"userType":userType,
		"deleted" : deleted
	};
	sendRequest(url, input, method,"userResponseView");
	
}
function userResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearUser();
		showUserList();
	}
	displayMessage(response.result);
	if(response.result.indexOf("success") !== -1){
		$("#myModal").modal('hide');
	}
}
function populateUser(target){
	clearUser();
	$("#myModal").modal('show');
	$("#userid").val(target.id.replace(/disable|edit|activate/g,""));
	var firstName = $(target).closest("tr").find('td:eq(0)').text();
	var lastName = $(target).closest("tr").find('td:eq(1)').text();
	var userName = $(target).closest("tr").find('td:eq(2)').text();
	var mobile = $(target).closest("tr").find('td:eq(3)').text();
	var email = $(target).closest("tr").find('td:eq(4)').text();
	var password = $(target).attr("pwd");
	
	var selectUserValue = $(target).closest("tr").find('td:eq(5)').text();
	var selectUser = $("#selectUserType option").filter(function() {
		return $(this).text() == selectUserValue;
	}).first().attr("value");
	
	
	$("#firstName").val(firstName);
	$("#lastName").val(lastName);
	$("#username1").val(userName);
	$("#mobile").val(mobile);
	$("#email").val(email);
	$("#password").val("");
	$("#password").attr("disabled", "disabled"); 
	$("#confirmPassword").attr("disabled","disabled");
	$("#selectUserType").val(selectUser);
	$("#createUser").hide();
	$("#updateUser").show();
	$("#dummypass").val(password);
}

function clearUser(){
	$("#firstName").val("");
	$("#userid").val(0);
	$("#lastName").val("");
	$("#mobile").val("");
	$("#email").val("");
	$("#username1").val("");
	$("#password").removeAttr('disabled');
	$("#password").val("");
	$("#confirmPassword").removeAttr('disabled');
	$("#confirmPassword").val("");
	$("#selectUserType").val(0);

	$("#updateUser").hide();
	$("#createUser").show();
	displayMessage("");
}
$('#login').click(function() {
	var username = $("#userName").val();
	var password = $("#password").val();
	var specialChars = /^[A-Za-z\d\s]+$/;

	if (username == undefined || username.trim() == "") {
		displayMessage("Please enter User Name");
		return false;
	}
	if (username.trim().length < 3) {
		displayMessage("User Name should be greater than 3 characters");
		return false;
	}
	if (username.trim().length > 40) {
		displayMessage("User Name should be less than 40 characters");
		return false;
	}
	if (!specialChars.test(username)) {
		displayMessage('Special Characters not allowed in User Name');
		return false;
	}
	if (password == undefined || password.trim() == "") {
		displayMessage("Please enter Password");
		return false;
	}
	if (password.trim().length < 5) {
		displayMessage("Password should be greater than 5 characters");
		return false;
	}
	if (password.trim().length > 30) {
		displayMessage("Password should be less than 30 characters");
		return false;
	} else {
		$("#login-form").submit();
		//$("#login-form").trigger("reset");
	}
});


function otp() {
	
	var userName = $("#username2").val();
	if (userName == undefined || userName.trim().length < 3 || userName == "") {
		displayMessage("Please enter valid User Name");
		return false;
	}
	
	$.ajax({
		url : "generateotp",
		async : false,
		data : "userName=" + userName,
		error : function(response) {
			displayMessage(response);
		},
		complete : function(response) {
			var obj = response.responseText;
			if (obj.trim() == "true" || obj.trim() == true) {
				showChangePassword();
			} else {
				displayMessage("Invalid User Name");
			}
		},
		type : "GET"
			 
	});

}

function changePassword() {
	var URL = $('#fullURL').val();
	var userName = $("#username2").val();
	var otp = $("#otpfield").val();
	var newpassword = $("#newpassword").val();
	var confirmpassword = $("#confirmpassword").val();
	var specialChars = /^[A-Za-z\d\s]+$/;
	
	
	if (userName == undefined || userName.trim() == "") {
		displayMessage("Please enter User Name");
		return false;
	}
	if (userName.trim().length < 3) {
		displayMessage(" User Name should be greater than 3 characters");
		return false;
	}
	if (userName.trim().length > 40) {
		displayMessage("User Name should be less than 40 characters");
		return false;
	}
	if (!specialChars.test(userName)) {
		displayMessage('Special characters not allowed in User Name');
		return false;
	}
	if (otp == undefined) {
		displayMessage("OTP field must be filled");
		return false;
	}
	if (otp.trim() == "") {
		displayMessage("OTP field must be filled");
		return false;
	}
	if (newpassword == undefined) {
		displayMessage("Password field must be filled");
		return false;
	}
	if (newpassword.trim() == "") {
		displayMessage("Password field must be filled");
		return false;
	}
	if (newpassword.trim().length < 5) {
		displayMessage("New Password length should be greater than 5 characters");
		return false;
	}
	if (newpassword.trim().length > 30) {
		displayMessage("New Password length should be less than 30 characters");
		return false;
	}
	if (confirmpassword == undefined) {
		displayMessage("Confirm Password field must be filled");
		return false;
	}
	if (confirmpassword.trim() == "") {
		displayMessage("Confirm Password field must be filled");
		return false;
	}
	if (confirmpassword.trim().length < 5) {
		displayMessage("Confirm Password length should be greater than 5 characters");
		return false;
	}
	if (confirmpassword.trim().length > 30) {
		displayMessage("Confirm Password length should be less than 30 characters");
		return false;
	}
	if (newpassword != confirmpassword) {
		displayMessage("Password Mismatching...");
		return false;
	}
	var input = {
		"userName" : userName,
		"password" : newpassword,
		"otp" : otp
	};
	sendRequest(URL + "/changepassword", input, "POST", "redirectTo");
}

function showChangePassword() {
	$("#otpbutton").hide();
	$("#backbutton").hide();
	$("#otpfield").show();
	$("#newpassword").show();
	$("#confirmpassword").show();
	$("#save").show();
	displayMessage("OTP sent successfully");
}

function redirectTo(response) {
	if (response == true) {
		
		displayMessage("Password changed successfully");
		setTimeout(function(){
			window.location.href= $('#fullURL').val()+"/login";
		},3000);
		
	} else {
		displayMessage("Failed to update password");
	}
}



function responseMessage(response) {
	var obj = response.result;
	displayMessage(obj);
	if(obj.indexOf("success") !== -1){
		clearSignUpFields();
	}
}

function clearFields() {
	displayMessage("");
	$("#userName").val("");
	$("#password").val("");
	$("#username1").val("");
	$("#email").val("");
	$("#mobile").val("");
	$("#password1").val("");
	$("#confirm-password").val("");
}
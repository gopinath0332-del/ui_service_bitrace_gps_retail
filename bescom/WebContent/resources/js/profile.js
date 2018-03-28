function submitProfile(){
	var firstName = $("#firstName").val();
	var lastName = $("#lastName").val();
	var mobileNumber = $("#mobileNumber").val();
	var occupation = $("#occupation").val();
	var email = $("#email").val();
	var userName = $("#userName").val();
	var url = "profileUpdate";
	var method = "POST";
	var emailReg = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,5}\b$/i;
	var mobilereg = /^[789]\d{9}$/;
	var specialChars = /^[A-Za-z\d\s]+$/;
	

    if (firstName.trim() == "") {
		displayMessage(" Please enter first name");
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
		displayMessage('Special characters not allowed in first name');
		return false;
	}
	if (lastName.trim() == "") {
		displayMessage("Please enter last name");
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
		displayMessage('Special characters not allowed in last name');
		return false;
	}
	if (mobileNumber == undefined) {
		displayMessage("Mobile field must be filled");
		return false;
	}
	if (!mobilereg.test(mobileNumber)) {
		displayMessage("Please enter valid mobile number");
		return false;
	}
	if (mobileNumber.trim().length != 10) {
		displayMessage("Mobile number should  be  10 digits only");
		return false;
	}
	if (occupation.trim()!= "") {
		if (occupation.trim().length > 45) {
			displayMessage("occupation  should not be greater than 45 characters");
			return false;
		}
	}
	if (email == undefined) {
		displayMessage("E-mail field must be filled");
		return false;
	}
	if (email.trim().length > 30) {
		displayMessage("E-mail length should be less than 30 characters");
		return false;
	}
	if (!emailReg.test(email)) {
		displayMessage("Please enter valid email-id");
		return false;
	}
	
	
	var input = {
 			"userName" : userName,	
 			"firstName" : firstName,
 			"lastName" : lastName,
 			"mobileNumber" : mobileNumber,
 			"occupation" : occupation,
 			"email" : email
	};
	sendRequest(url, input, method,"profileResponseView");
}

function profileResponseView(response){
	displayMessage(response.result);
}

function changePassword(){
	var url = "profilePasswordUpdate";
	var method = "POST";
	var userName = $("#userName").val();
	var currentPassword = $("#currentPassword").val();
	var newPassword = $("#newPassword").val();
	var confirmPassword = $("#confirmPassword").val();
	
	
	if (currentPassword == undefined) {
		displayMessage("Current Password field must be filled");
		return false;
	}
	if (currentPassword.trim() == "") {
		displayMessage("Current Password field must be filled");
		return false;
	}
	if (currentPassword.trim().length < 5) {
		displayMessage("Password length should be greater than 5 characters");
		return false;
	}
	if (currentPassword.trim().length > 40) {
		displayMessage("Current Password length should be less than 40 characters");
		return false;
	}
	if (newPassword == undefined) {
		displayMessage("New Password field must be filled");
		return false;
	}
	if (newPassword.trim() == "") {
		displayMessage("New Password field must be filled");
		return false;
	}
	if (newPassword.trim().length < 5) {
		displayMessage("New Password length should be greater than 5 characters");
		return false;
	}
	if (newPassword.trim().length > 40) {
		displayMessage("New Password length should be less than 40 characters");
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
	if (confirmPassword.trim().length > 40) {
		displayMessage("Confirm Password length should be less than 40 characters");
		return false;
	}
	if (newPassword != confirmPassword) {
		displayMessage("Password Mismatching...");
		return false;
	}
	
	var input = {
		"userName" : userName,	
		"oldPassword" : currentPassword,
		"newPassword" : newPassword
	};
	sendRequest(url, input, method,"passwordResponseView");
}

function passwordResponseView(response){
	if(response.result.indexOf("success") !== -1){
		$("#currentPassword").val("");
		$("#newPassword").val("");
		$("#confirmPassword").val("");
	}
	displayMessage(response.result);
}

function uploadImg(){
	var img = $("#imgFile").val();
	console.log("image variable is "+img);
	if(img == "" || img === undefined){
		displayMessage("Please select image");
		return false;
	}
	document.getElementById("myForm").submit();
}

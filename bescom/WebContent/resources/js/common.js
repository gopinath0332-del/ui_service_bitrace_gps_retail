var myVar = "";

function displayMessage(message) {
	clearTimeout(myVar);
	$("#message").html(message);
	myVar = setTimeout(function() {
		$("#message").html("");
	}, 5000);
}

function setMyVar() {
	myVar = setTimeout(function() {
		$("#message").html("");
	}, 5000);
}

function clearResponseMessage() {
	clearTimeout(myVar);
	$("#message").html("");
}

$("#mobile").keypress(function(e) {
	if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
		displayMessage("Please enter numbers only ");
		return false;
	}
});
function bigImg(x) {
	x.style.height = "33px";
	x.style.width = "33px";
}

function normalImg(x) {
	x.style.height = "32px";
	x.style.width = "32px";

}
function sendRequest(url, input, method, callback) {
	$.ajax({
		url : url,
		async : false,
		data : JSON.stringify(input),
		success : function(response) {
			if (callback != undefined && callback != "") {
				window[callback](response);
			}
		},
		error : function(response) {
			displayMessage("Error while sent request");
		},
		type : method,
		contentType : 'application/json',
		dataType : 'json'
	});
}

function showList(List, fieldId, fieldText) {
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

function logout() {
	var result = confirm("Are you sure, you want to logout?");
	if (result == true) {
		window.location.href = "logout";
	}
}

function viewDashboard() {
	var redirectWindow = window.open('http://127.0.0.1:3248/', '_blank');
	redirectWindow.location;
}

function viewOurWebsite() {
	var redirectWindow = window.open('http://spiotsystems.com/', '_blank');
	redirectWindow.location;
}

/*Script is for menu in all page*/

$(function() {

	$('li > a.item').on('click', function(event) {

		event.preventDefault()

		$(this).parent().find('ul').first().toggle(300);

		$(this).parent().siblings().find('ul').hide(200);

		//Hide menu when clicked outside
		$(this).parent().find('ul').mouseleave(function() {
			var thisUI = $(this);
			$('html').click(function() {
				thisUI.hide();
				$('html').unbind('click');
			});
		});

	});

});

/* Script is for Latest menu in all page*/

var theToggle = document.getElementById('toggle');
function hasClass(elem, className) {
	return new RegExp(' ' + className + ' ').test(' ' + elem.className + ' ');
}
function addClass(elem, className) {
	if (!hasClass(elem, className)) {
		elem.className += ' ' + className;
	}
}

function toggleClass(elem, className) {
	var newClass = ' ' + elem.className.replace(/[\t\r\n]/g, " ") + ' ';
	if (hasClass(elem, className)) {
		while (newClass.indexOf(" " + className + " ") >= 0) {
			newClass = newClass.replace(" " + className + " ", " ");
		}
		elem.className = newClass.replace(/^\s+|\s+$/g, '');
	} else {
		elem.className += ' ' + className;
	}
}
theToggle.onclick = function() {
	toggleClass(this, 'on');
	return false;
}

function showadminmenu() {
	var x = document.getElementById("admin-click");
	console.log(x.style.display);
	if (x.style.display === "none" || x.style.display === "") {
		x.style.display = "block";
	} else {
		x.style.display = "none";
	}
}
function showadminmenum() {
	var x1 = document.getElementById("admin-clickm");
	$("#admin-clickm2").slideUp();
	if (x1.style.display === "none" || x1.style.display === "") {
		$("#admin-clickm").slideDown("3000");
	} else {
		$("#admin-clickm").slideUp();
	}
}
function showadminmenum2() {
	$("#admin-clickm").slideUp();
	var x2 = document.getElementById("admin-clickm2");
	if (x2.style.display === "none" || x2.style.display === "") {
		$("#admin-clickm2").slideDown("3000");
	} else {
		$("#admin-clickm2").slideUp();
	}
}
function showadminmenumset() {
	var x = document.getElementById("admin-clickm4");
	if (x.style.display === "none" || x.style.display === "") {
		x.style.display = "block";
	} else {
		x.style.display = "none";
	}
}
function showadminmenumsett() {
	var x = document.getElementById("admin-clickm5");
	if (x.style.display === "none" || x.style.display === "") {
		$("#admin-clickm5").slideDown("3000");
	} else {
		$("#admin-clickm5").slideUp();
	}
}
function dashbtn() {
	$("#dash-bn").slideUp();
	var x2 = document.getElementById("dash-bn");
	if (x2.style.display === "none" || x2.style.display === "") {
		$("#dash-bn").slideDown("3000");
	} else {
		$("#dash-bn").slideUp();
	}
}
function showadminmenumset7() {
	var x = document.getElementById("admin-clickm7");
	if (x.style.display === "none" || x.style.display === "") {
		x.style.display = "block";
	} else {
		x.style.display = "none";
	}
}
$(document).ready(function(){
	//alarmCount();
});


function alarmCount(){
	$.ajax({
		url : "getAlarmCount",
		async : false,
		success : function(response) {
			displayAlarm(response);
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "Post"
	});
	
}


function displayAlarm(response){
	var speedCount = response.speedCount;
	var boundaryCount = response.boundaryCount;
	var sosCount = response.sosCount;
	var overAllCount = speedCount+boundaryCount+sosCount;
	document.getElementById("speedCount").innerHTML =  "("+speedCount+")";
	document.getElementById("boundaryCount").innerHTML =  "("+boundaryCount+")";
	document.getElementById("sosCount").innerHTML =  "("+sosCount+")";
	document.getElementById("overAllCount").innerHTML = "("+overAllCount+")";
	
	setTimeout(function() {
		alarmCount();
	}, 3000);
}
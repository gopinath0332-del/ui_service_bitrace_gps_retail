function showGroupList() {
	$.ajax({
		url : "getGroupList",
		async : false,
		success : function(response) {
			groupList(response);
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

$('#groupTable').on('click', '[name="editGroup"]', function() {
	populateGroup(this);
});

$('#groupTable').on('click', '[name="deleteGroup"]', function() {
	manageGroup(this);
});

$("#createGroup,#updateGroup").click(function() {
	manageGroup(this);
});

function groupList(groupList) {
	var URL = $('#fullURL').val();
	var groupArray = new Array();
	if (groupList != undefined && groupList.length > 0) {
		$.each(groupList, function(i) {
			var group = groupList[i];

			var editImg = $('<img>');
			editImg.attr('src', URL + '/resources/resources/images/edit.png');
			editImg.attr('id', group.id + "edit");
			editImg.attr('name', 'editGroup');
			editImg.attr('style', 'cursor: pointer');
			editImg.attr('onmouseover', 'bigImg(this)');
			editImg.attr('onmouseout', 'normalImg(this)');

			var statusImg = $('<img>');
			statusImg.attr('src', URL
					+ '/resources/resources/images/delete.png');
			statusImg.attr('name', 'deleteGroup');
			statusImg.attr('id', group.id + "activate");
			statusImg.attr('style', 'cursor: pointer');
			statusImg.attr('onmouseover', 'bigImg(this)');
			statusImg.attr('onmouseout', 'normalImg(this)');

			groupArray.push([ group.groupName, editImg.prop('outerHTML'),
					statusImg.prop('outerHTML') ]);
		});
	}
	$('#groupTable').DataTable({
		data : groupArray,
		/*"scrollY":        "250px",
	    "scrollCollapse": true,
	    "paging":         true,*/
		destroy : true,
		columns : [ {
			title : "Group Name"
		}, {
			title : "Edit"
		}, {
			title : "Delete"
		} ]
	});
}
function manageGroup(target) {
	var groupName = $("#groupName").val();
	var URL = $("#fullURL").val();
	var groupId = $("#groupId").val();
	var specialChars = /^[A-Za-z\d\s]+$/;

	var method = "POST";
	var url = "insertgroup";
	var deleted = 0;

	if (target.name == "deleteGroup") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			groupId = target.id.replace(/disable|edit|activate/g, "");
			groupName = $(target).closest("tr").find('td:eq(0)').text();
			deleted = 1;
			url = "deletegroup";
		} else {
			return false;
		}
	} else if (target.id == "updateGroup") {
		url = "updategroup";
	}
	if (target.name != "deleteGroup") {
		if (groupName.trim() == "") {
			displayMessage("Group name must be filled");
			$("#groupName").focus();
			return false;
		}
		if (groupName.trim().length > 40) {
			displayMessage("Group Name must be less than 40 characters");
			$("#groupName").focus();
			return false;
		}
		if (!specialChars.test(groupName)) {
			displayMessage('Special characters not allowed in Group Name');
			$("#groupName").focus();
			return false;
		}
	}
	var input = {
		"id" : groupId,
		"groupName" : groupName,
		"deleted" : deleted
	};
	sendRequest(url, input, method, "groupResponseView");
}

function groupResponseView(response) {
	if (response.result.indexOf("success") !== -1) {
		clearGroup();
		showGroupList();
	}
	displayMessage(response.result);
}

function populateGroup(target) {
	$("#groupId").val(target.id.replace(/disable|edit|activate/g, ""));
	var groupName = $(target).closest("tr").find('td:eq(0)').text();
	$("#groupName").val(groupName);
	$("#createGroup").hide();
	$("#updateGroup").show();
	$("#clearGroup").show();
}

function clearGroup() {
	displayMessage("");
	$("#groupId").val("0");
	$("#groupName").val("");
	$("#createGroup").show();
	$("#updateGroup").hide();
}
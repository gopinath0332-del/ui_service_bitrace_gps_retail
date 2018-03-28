
$(document).ready(function() {

$.ajax({
	url : "getGroupForSubGrouplist",
	async : false,
	success : function(response) {
		showGrouplist(response,"#selectGroup","Select Group");
	},
	error : function(response) {
		displayMessage("Error" + response);
	},
	method : "GET"
});
showSubGroupList();
});

function showSubGroupList(){
	$.ajax({
		url : "getSubGroupList",
		async : false,
		success : function(response) {
			subGroupList(response);
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function showGrouplist(List,fieldId,fieldText){
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append(
	        $('<option></option>').val("0").html(fieldText)
	    );
	if(List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append(
		        $('<option></option>').val(object.id).html(object.groupName)
		    );
		});
	}
}


$('#subGroupTable').on('click', '[name="editSubGroup"]', function(){
	populateGroup(this);
});

$('#subGroupTable').on('click', '[name="deleteSubGroup"]', function(){
	manageSubGroup(this);
});

$("#createSubGroup,#updateSubGroup").click(function() {
	manageSubGroup(this);
});


function subGroupList(subGroupList){
	var URL = $('#fullURL').val();
	var subGroupArray = new Array();
	if(subGroupList != undefined && subGroupList.length > 0) {
    	$.each(subGroupList, function(i) {
    		 var subGroup = subGroupList[i];
    		 
    		 var editImg = $('<img>'); 
    		 editImg.attr('src', URL+'/resources/resources/images/edit.png');
    		 editImg.attr('id', subGroup.id+"edit");
    		 editImg.attr('name', 'editSubGroup');
    		 editImg.attr('style', 'cursor: pointer');
    		 editImg.attr('onmouseover', 'bigImg(this)');
    		 editImg.attr('onmouseout', 'normalImg(this)');
    		 
    		 var statusImg = $('<img>'); 
    		 statusImg.attr('src', URL+'/resources/resources/images/delete.png');
        	 statusImg.attr('name', 'deleteSubGroup');
        	 statusImg.attr('id', subGroup.id+"activate");
        	 statusImg.attr('style', 'cursor: pointer');
        	 statusImg.attr('onmouseover', 'bigImg(this)');
        	 statusImg.attr('onmouseout', 'normalImg(this)');
        	 
        	 subGroupArray.push([subGroup.group.groupName,subGroup.subGroupName,editImg.prop('outerHTML'),statusImg.prop('outerHTML')]);
    	});
	}
	$('#subGroupTable').DataTable({
		data : subGroupArray,
		destroy: true,
		columns : [ {
			title : "Group Name"
		}, {
			title : "Sub Group Name"
		}, 
		 {
			title : "Edit"
		}, {
			title : "Delete"
		}  ]
	});
}
function manageSubGroup(target){
	var selectedGroup= $("#selectGroup").val();
	var subGroupId= $("#subGroupId").val();
	var URL = $("#fullURL").val();
	var subGroupName = $("#subGroupName").val();
	var specialChars = /^[A-Za-z\d\s]+$/;
	
	var method = "POST";
	var url = "insertSubGroup";
	var deleted = 0;
	
	if(target.name == "deleteSubGroup") {
		var result = confirm("Are you sure, you want to delete?");
		if (result == true) {
			
			subGroupId = target.id.replace(/disable|edit|activate/g,"");
			var selectedGroup = $(target).closest("tr").find('td:eq(0)').text();
			
			selectedGroup = $("#selectGroup option").filter(function() {
				return $(this).text() == selectedGroup;
			}).first().attr("value");
			
			var subGroupName = $(target).closest("tr").find('td:eq(1)').text();
			
			deleted = 1;
			url = "deleteSubGroup";
			}else{
				return false;
			}
		
	}else if(target.id == "updateSubGroup"){
		url = "updateSubGroup";
	}
	
	if(target.name != "deleteSubGroup"){
		
		if(selectedGroup == 0){
			displayMessage(" Group  must be selected");
			return false;
		}
		if(subGroupName.trim() == ""){
			displayMessage("Sub Group Name must be filled");
			return false;
		}
		if(subGroupName.trim().length > 40){
			displayMessage("Sub Group Name must be less than 40 characters");
			return false;
		}
		 if(!specialChars.test(subGroupName)) {
			 displayMessage('Special characters not allowed in Sub Group Name');
		        return false;
		    }
	}
	
	var group = {
			"id" :  selectedGroup
	}
	var input = {
 			"id" : subGroupId,	
 			"group" : group,
 			"subGroupName" : subGroupName,
 			"deleted" : deleted
	};
	sendRequest(url, input, method,"groupResponseView");
}

function groupResponseView(response){
	if(response.result.indexOf("success") !== -1){
		clearSubGroup();
		showSubGroupList();
	}
	displayMessage(response.result);
}

function populateGroup(target){
	$("#subGroupId").val(target.id.replace(/disable|edit|activate/g,""));
	var groupName = $(target).closest("tr").find('td:eq(0)').text();
	var groupNameId = $("#selectGroup option").filter(function() {
		return $(this).text() == groupName;
	}).first().attr("value");
	
	var subGroupName = $(target).closest("tr").find('td:eq(1)').text();
	
	$("#selectGroup").val(groupNameId);
	$("#subGroupName").val(subGroupName);
	$("#createSubGroup").hide();
	$("#updateSubGroup").show();
	$("#clearSubGroup").show();
}

function clearSubGroup(){
	displayMessage("");
	$("#selectGroup").val("0");
	$("#subGroupName").val("");
	$("#createSubGroup").show();
	$("#updateSubGroup").hide();
}
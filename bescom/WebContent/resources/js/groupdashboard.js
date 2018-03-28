var myMap;

$(document).ready(function() {
    var dataArray = new Array();
    viewTable(dataArray);
    getAllDeviceDetails();
    showGroupList();
});

function getAllDeviceDetails(){
	$.ajax({
		url : "getVehicleDetailsForReport",
		async : false,
		success : function(response) {
			console.log("response "+response);
			myMap = response;
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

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

function groupList(response){
	var fieldId = $("#groupid");
	fieldId.empty();
	fieldId.append(
	        $('<option></option>').val("0").html("Select Group")
	    );
	if(response != undefined && response.length > 0) {
		$.each(response, function(i) {
			var object = response[i];
			fieldId.append(
		        $('<option></option>').val(object.id).html(object.groupName)
		    );
		});
	}
}

function viewTable(dataArray){
	drawTable(dataArray,"groupTable");
}

function drawTable(dataArray,tableId){
	$('#'+tableId).DataTable({
        data : dataArray,
        destroy : true,
        columns : [ {
          title : "Vehicle Name"
        }, {
          title : "Vehicle Number"
        }, {
          title : "Driver Name"
        },{
          title : "Vehicle Status"
        } ,{
          title : "Speed"
        } ,{
          title : "Last Move"
        }  ]
    });
}

$(function(){
  $("#groupid").change(function() {
      var selectedGroup = $("#groupid").val();
      if(selectedGroup == 0){
          var dataArray = new Array();
          viewTable(dataArray);
      }
      else{
          var dataArray = new Array();
          viewTable(dataArray);
          getSubGroupForGroup(selectedGroup);
      }
  });
  $("#subgroupid").change(function() {
        var dataArray = new Array();
        viewTable(dataArray);
  });
});

function getSubGroupForGroup(groupId){
	$.ajax({
		url : "getSubGroupForGroup",
		data : "groupId="+groupId,
		async : false,
		success : function(response) {
			showSelectedSubGroup(response, "#subgroupid", "Select Subgroup");
		},
		error : function(response) {
			displayMessage("Error" + response);
		},
		method : "GET"
	});
}

function showSelectedSubGroup(List, fieldId, fieldText){
	var fieldId = $(fieldId);
	fieldId.empty();
	fieldId.append($('<option></option>').val("0").html(fieldText));
	if (List != undefined && List.length > 0) {groupTable
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object[0]).html(
					object[1]));
		});
	}
}

function getGroupData(){
    var subGroupId = $("#subgroupid").val();
    $.ajax({
		url : "getGroupData",
		data : "subGroupId="+subGroupId,
		async : false,
		success : function(response) {
			writeTableData(response,"groupTable");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function showLoader(){
    document.getElementById('loaderid').style.visibility="visible";
}

function hideLoader(){
    document.getElementById('loaderid').style.visibility="hidden";
}

function writeTableData(response,tableId){
    var count;
    var running = 0;
    var idle = 0;
    var stop = 0;
    var dataArray = new Array();
    for(count=0;count<response.length;count++){
    	var deviceId = response[count][0];
    	if(myMap[deviceId] != undefined){
	        var tempVehicleStatus = "";
	        if(response[count][1] == "00"){
	            tempVehicleStatus = "OFF";
	            stop = stop+1;
	        }
	        if(response[count][1] == "01" && parseInt(response[count][2]) > 0){
	            tempVehicleStatus = "RUNNING";
	            running = running+1;
	        }
	        if(response[count][1] == "01" && parseInt(response[count][2]) == 0){
	            tempVehicleStatus = "IDLE";
	            idle = idle+1;
	        }
	        $("#totalid").html(response.length);
	        $("#onlineid").html(parseInt(running)+parseInt(idle));
	        $("#movingid").html(running);
	        $("#idleid").html(idle);
	        $("#parkid").html(stop);
	        
	        var createdDate = new Date(response[count][3]);
	        var dateOnly = createdDate.toLocaleDateString();
	        var tmpDate = dateOnly.split("/")[2]+"-"+dateOnly.split("/")[0]+"-"+dateOnly.split("/")[1]+" "+new Date(response[count][3]).toLocaleTimeString();
	        dataArray.push([myMap[deviceId][1],myMap[deviceId][2].toUpperCase(),myMap[deviceId][3],
	        	tempVehicleStatus,response[count][2],tmpDate]); 
    	}
    }
    
    $('#'+tableId).DataTable({
    	data : dataArray,
        destroy : true,
        columns : [ {
          title : "Vehicle Name"
        }, {
          title : "Vehicle Number"
        }, {
          title : "Driver Name"
        },{
          title : "Vehicle Status"
        } ,{
          title : "Speed"
        } ,{
          title : "Last Move"
        }  ]
    });
    
}
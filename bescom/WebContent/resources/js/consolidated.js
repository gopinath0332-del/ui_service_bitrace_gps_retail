var myMap;

$(document).ready(function() {
    $("#startdate" ).daterangepicker({
        timePicker: true,
        timePickerIncrement: 15,
        locale: {
            format: 'YYYY-MM-DD HH:mm:ss'
        }
    });
    
    $("#enddate" ).daterangepicker({
        timePicker: true,
        timePickerIncrement: 15,
        locale: {
            format: 'YYYY-MM-DD HH:mm:ss'
        }
    });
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
	var fieldId = $("#groupidveh");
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
	drawTable(dataArray,"testing1");
	drawTable(dataArray,"testing2");
	drawTable(dataArray,"testing3");
	drawTable(dataArray,"testing4");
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
  $("#groupidveh").change(function() {
      var selectedGroup = $("#groupidveh").val();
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
  $("#subgroupidveh").change(function() {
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
			showSelectedSubGroup(response, "#subgroupidveh", "Select Subgroup");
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
	if (List != undefined && List.length > 0) {
		$.each(List, function(i) {
			var object = List[i];
			fieldId.append($('<option></option>').val(object[0]).html(
					object[1]));
		});
	}
}

function getDataForDate(){
    movingData();
    idleData();
    stopData();
    overSpeedData();
    boundaryData();
    sosData();
}

function movingDataView(){
	$("#table2Id").css("display","none");
	$("#table3Id").css("display","none");
	$("#table4Id").css("display","none");
	$("#table5Id").css("display","none");
	$("#table6Id").css("display","none");
	$("#table1Id").css("display","block");
}

function idleDataView(){
	$("#table1Id").css("display","none");
	$("#table3Id").css("display","none");
	$("#table4Id").css("display","none");
	$("#table5Id").css("display","none");
	$("#table6Id").css("display","none");
	$("#table2Id").css("display","block");
}

function stopDataView(){
	$("#table1Id").css("display","none");
	$("#table2Id").css("display","none");
	$("#table4Id").css("display","none");
	$("#table5Id").css("display","none");
	$("#table6Id").css("display","none");
	$("#table3Id").css("display","block");
}

function overSpeedDataView(){
	$("#table1Id").css("display","none");
	$("#table2Id").css("display","none");
	$("#table3Id").css("display","none");
	$("#table5Id").css("display","none");
	$("#table6Id").css("display","none");
	$("#table4Id").css("display","block");
}

function boundaryDataView(){
	$("#table1Id").css("display","none");
	$("#table2Id").css("display","none");
	$("#table3Id").css("display","none");
	$("#table4Id").css("display","none");
	$("#table6Id").css("display","none");
	$("#table5Id").css("display","block");
}

function sosDataView(){
	$("#table1Id").css("display","none");
	$("#table2Id").css("display","none");
	$("#table3Id").css("display","none");
	$("#table4Id").css("display","none");
	$("#table5Id").css("display","none");
	$("#table6Id").css("display","block");
}

function movingData(){
    var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "getMovingData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing1");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function idleData(){
	var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "idleData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing2");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}
	
function stopData(){
	var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "stopData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing3");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function boundaryData(){
	var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "boundaryData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing5");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function sosData(){
	var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "sosData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing6");
		},
		error : function(response) {
			displayMessage("Error : " + response);
		},
		method : "GET"
	});
}

function overSpeedData(){
	var startDate = $("#startdate").val();
    var endDate = $("#enddate").val();  
    var subGroupId = $("#subgroupidveh").val();
    $.ajax({
		url : "overSpeedData",
		data : "subGroupId="+subGroupId+"&startDate="+startDate+"&endDate="+endDate,
		async : false,
		success : function(response) {
			writeTableData(response,"testing4");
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
    var dataArray = new Array();
    for(count=0;count<response.length;count++){
    	var deviceId = response[count][0];
    	if(myMap[deviceId] != undefined){
            var tempVehicleStatus = "";
            if(response[count][1] == "00"){
                tempVehicleStatus = "OFF";
            }
            if(response[count][1] == "01" && parseInt(response[count][2]) > 0){
                tempVehicleStatus = "ON";
            }
            if(response[count][1] == "01" && parseInt(response[count][2]) == 0){
                tempVehicleStatus = "IDLE";
            }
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
<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>
<html lang="en">
<head>
<meta http-equiv="cache-control" content="max-age=0" />
<meta http-equiv="cache-control" content="no-cache" />
<meta http-equiv="expires" content="0" />
<meta http-equiv="expires" content="Tue, 01 Jan 1980 1:00:00 GMT" />
<meta http-equiv="pragma" content="no-cache" />
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<!-- Meta, title, CSS, favicons, etc. -->
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="SHORTCUT ICON" type="image/x-icon"
	href="${pageContext.request.contextPath}/resources/resources/images/fav_icon.png">
<title>BESCOM - MAPPING</title>
<link
	href="${pageContext.request.contextPath}/resources/resources/css/jquery.multiselect.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<!-- Bootstrap -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap.min.css"
	rel="stylesheet">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
	rel="stylesheet">
<!--fontawesome icon show in firefox-->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.css"
	rel="stylesheet">
<!-- NProgress -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/nprogress/nprogress.css"
	rel="stylesheet">
<!-- iCheck -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/iCheck/skins/flat/green.css"
	rel="stylesheet">
<!-- Datatables -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/datatables.net-buttons-bs/css/buttons.bootstrap.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/datatables.net-fixedheader-bs/css/fixedHeader.bootstrap.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/datatables.net-responsive-bs/css/responsive.bootstrap.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/datatables.net-scroller-bs/css/scroller.bootstrap.min.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/table/css/jquery.dataTables.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/menubar.css"
	rel="stylesheet">

<!-- Custom Theme Style -->
<link
	href="${pageContext.request.contextPath}/resources/resources/build/css/custom.min.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/style1.css"
	rel="stylesheet">
<style type="text/css">
.alert {
	padding: 20px;
	background-color: #f44336;
	color: white;
	opacity: 1;
	transition: opacity 0.6s;
	margin-bottom: 15px;
	cursor: pointer;
}

/* .alert.success {background-color: #4CAF50; */
}
.alert.info {
	background-color: #4CAF50;
	border: 1px solid blue;
}

.alert.warning {
	background-color: #ff9800;
}

.closebtn {
	margin-left: 15px;
	color: white;
	font-weight: bold;
	float: right;
	font-size: 22px;
	line-height: 20px;
	cursor: pointer;
	transition: 0.3s;
}

.closebtn:hover {
	color: black;
}

th {
	text-align: center;
}
</style>
</head>

<body style="overflow-x: hidden; overflow-y: hidden;">
	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">

	<section class="header-fixed">
		<div class="container-fluid">
		<div class="col-md-1  col-sm-1 col-xs-1 pad-00">
		
			<div class="col-md-6  col-sm-6 col-xs-6 pad-00">
				<a href="#menu" id="toggle"> <i
					class="fa fa-bars dropdown-toggle" id="menu-click"
					data-toggle="dropdown"></i>
				</a>

				<div id="menu">
					<ul id="menu-left-toggle" class="dropdown">
						<li><a href="${pageContext.request.contextPath}/home">Home</a></li>
						<!-- <li><a href="javascript:viewDashboard()">Dashboard</a></li> -->
						<li onclick="dashbtn()"><span>Dashboard <i
								class="fa fa-caret-down uuu" aria-hidden="true"></i>
						</span></li>
						<div id="dash-bn">
							<li><a
								href="${pageContext.request.contextPath}/consolidated">Consolidated
									Report </a></li>
							<li><a
								href="${pageContext.request.contextPath}/groupdashboard">Group</a></li>
						</div>
						<li class="divider"></li>
						<li><a href="${pageContext.request.contextPath}/track">Track</a></li>
						<%-- <li><a href="${pageContext.request.contextPath}/track1">Track 1</a></li> --%>
						<li><a href="${pageContext.request.contextPath}/trace">Trace</a></li>
						<%-- <li><a href="${pageContext.request.contextPath}/trackHistory">Trace 1</a></li> --%>
						<c:if test="${userObject == 'Admin'}">
							<li><a href="${pageContext.request.contextPath}/fuseEngine">Immobilizer</a></li>
						</c:if>
						<li class="divider"></li>
						<c:if test="${userObject == 'Admin'}">
							<li>
							<li><a href="#">Administration</a></li>
							</li>

							<div id="admin-click">
								<li onclick="showadminmenum()"><span>Management <i
										class="fa fa-caret-down" aria-hidden="true"></i>
								</span></li>
								<div id="admin-clickm">
									<li><a href="${pageContext.request.contextPath}/group">Group
									</a></li>
									<li><a href="${pageContext.request.contextPath}/subgroup">Subgroup</a></li>
									<li><a href="${pageContext.request.contextPath}/vehicle">Vehicle</a></li>
									<li><a href="${pageContext.request.contextPath}/employee">Employee</a></li>
									<li><a href="${pageContext.request.contextPath}/device">Device</a></li>
								</div>


								<li onclick="showadminmenum2()"><span>Mapping <i
										class="fa fa-caret-down" aria-hidden="true"></i>
								</span></li>
								<div id="admin-clickm2">
									<li><a
										href="${pageContext.request.contextPath}/vehiclemapping">Vehicle</a></li>
									<li><a
										href="${pageContext.request.contextPath}/employeemapping">Employee</a></li>
									<li><a
										href="${pageContext.request.contextPath}/groupmapping">Group</a></li>
									<li><a
										href="${pageContext.request.contextPath}/addSosNumber">SOS
											Number</a></li>
									<li><a href="${pageContext.request.contextPath}/uservehicles">User Vehicles</a></li>
									<li><a href="${pageContext.request.contextPath}/boundary">Boundary</a></li>
								</div>


								<li id="submenuextra"><a
									href="${pageContext.request.contextPath}/registration">User
										Registration</a></li>

							</div>
							<li class="divider"></li>
						</c:if>

					</ul>
				</div>
			</div>
			
			<div class="col-md-6  col-sm-6 col-xs-6 pad-00">
			
						<a href="${pageContext.request.contextPath}/home">
						<i class="fa fa-home" aria-hidden="true" style="color: #fff;font-size: 28px;margin-top: 12px;"></i></a>
					
					</div>
				</div>	
			<div class="col-md-2  col-sm-2 col-xs-2 pad-00" id="logo">
			
				<img
					src="${pageContext.request.contextPath}/resources/resources/images/bes.png"
					class="img-responsive">
			</div>
			<div class="col-md-6  col-sm-6 col-xs-6 main-heading center">
				<p>Vehicle Tracking System</p>
			</div>
			<!-- <div class="col-md-1" id="alarm1" >
			<span id="drop-down" onclick="showadminmenumset7()"
					style="cursor: pointer;"><i style="margin-top: 35px;" class="fa fa-bell" aria-hidden="true"></i> <span class="badge" id="overAllCount"></span> </span>
				<div class="menu-right-toggle" id="admin-clickm7">
					<ul class="menu-inner-disp">
						<li><a href="">Boundary <span class="badge" id="boundaryCount"></span></a></li>
						<li><a href="">SOS <span class="badge" id="sosCount"></span></a></li>
						<li><a href="">Speed <span class="badge" id="speedCount"></span></a></li>
					</ul>
				</div>
			</div> -->
			<div class="col-md-2  col-sm-2 col-xs-2" id="username">
				<span>${userName}</span>
			</div>
			<div class="col-md-1  col-sm-1 col-xs-1" id="dropdown-right">

				<span id="drop-down" onclick="showadminmenumset()"
					style="cursor: pointer;"><i class="fa fa-cog fa-6"
					aria-hidden="true"></i></span>

				<div class="menu-right-toggle" id="admin-clickm4">
					<ul class="menu-inner-disp">
						<c:if test="${userObject == 'Admin'}">
							<li><a href="#" onclick="showadminmenumsett()">Settings
									<i class="fa fa-caret-down" aria-hidden="true"></i>
							</a></li>
							<div class="action-menu" id="admin-clickm5">
								<ul id="act1-ul">
									<li><a href="${pageContext.request.contextPath}/action">Action
											Owner</a></li>
									<li><a
										href="${pageContext.request.contextPath}/actionmapping">Action
											Mapping</a></li>
								</ul>
							</div>
						</c:if>
						<li><a target=_blank 
						href="${pageContext.request.contextPath}/resources/resources/helpdocument/Tracking_Application_Help.pdf">Help</a></li>
						<li><a href="javascript:logout()">Logout</a></li>
						<li class="divider12"></li>
						<li><a href="">About VTS</a></li>
					</ul>
				</div>

			</div>
		</div>
	</section>

	<div class="container">
		<div class="main_container">
			<div class="container-fluid"
				style="background: #fff; padding-top: 10px;">
				<h3 style="text-align: center; line-height: 25px; color: #2a3f54;">Vehicle
					Mapping</h3>
			</div>
			<div id="bodyContent">
				<div class="clearfix"></div>
				<div class="row" style="height: 100%; background: #fff;">
					<div class="col-md-12 text-center">
						<div id="exTab1" class="container">
							<div id="message"
								style="font-size: 15px; height: 34px; width: 100%; text-align: center;"></div>
							<div class="tab-content clearfix">
								<div class="tab-pane active" id="1a" style="background: #fff;">
									<div class="container-fluid">
										<div class="row">
											<div class="col-md-12">
												<div class="col-md-3 form-group">
													<select class="form-control" id="deviceSelect">
													</select> <input type="hidden" value="0" name="deviceMappingId"
														id="deviceMappingId">
												</div>
												<div class="col-md-3 form-group">
													<select class="form-control" id="vehicleSelect">
													</select>
												</div>
												<div class="col-md-3">
													<button type="button" id="createDeviceMapping" class="btn"
														style="background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Create</button>
													<button type="button" id="updateDeviceMapping" class="btn"
														style="display: none; background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Update</button>
												</div>
												<div class="col-md-3">
													<button type="button" onclick="clearDeviceMapping()"
														class="btn"
														style="background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Clear</button>
												</div>
											</div>
										</div>
									</div>
									<br> <br>
									<div class="inner"
										>
										<table id="deviceMappingTable" class="display" width="100%"></table>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="footer1">
		<div class="container">
			<span class="powered">Powered by Bitrace Technologies</span>
		</div>
	</div>

	<!-- jQuery -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/jquery/dist/jquery.min.js"></script>

	<!-- Bootstrap -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/js/bootstrap.min.js"></script>
	<!-- FastClick -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/fastclick/lib/fastclick.js"></script>
	<!-- NProgress -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/nprogress/nprogress.js"></script>
	<!-- iCheck -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/iCheck/icheck.min.js"></script>
	<!-- Datatables -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-buttons/js/dataTables.buttons.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatables.net-buttons-bs/js/buttons.bootstrap.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-buttons/js/buttons.flash.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-buttons/js/buttons.html5.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-buttons/js/buttons.print.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-fixedheader/js/dataTables.fixedHeader.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-keytable/js/dataTables.keyTable.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-responsive/js/dataTables.responsive.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net-responsive-bs/js/responsive.bootstrap.js"></script>
	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/vehicleMapping.js">
		
	</script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/groupMapping.js">
		
	</script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/deviceMapping.js">
		
	</script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/group.js">
		
	</script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/common.js">
		
	</script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/actionMapping.js">
		
	</script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/interface.js"></script>

	<script>
		jQuery.curCSS = function(element, prop, val) {
			return jQuery(element).css(prop, val);
		};

		$(document).ready(function() {

		});

		function alertTimeOut() {
			$("#alertMessage").delay(6000).fadeOut();
		}

		/*  function showTag()
		{
		$("#alertMessage").show();
		} 
		
		function makeRequest(){
			$.ajax({
				url : "getNotificationMessage",
				//data : "groupId=" + groupId,
				async : false,
				success : function(response) {
					showNotification(response);
				},
				method : "GET"
			});
		}
		
		function showNotification(message){
			console.log(message);
			if(message.trim() != ""){
			$("#alertMessage").html(message);
			$("#alertMessage").show();
			alertTimeOut();
			}
		}

		var close = document.getElementsByClassName("closebtn");
		var i;
		for (i = 0; i < close.length; i++) {
		    close[i].onclick = function(){
		        var div = this.parentElement;
		        div.style.opacity = "0";
		        setTimeout(function(){ div.style.display = "none"; }, 600);
		    }
		} */

		$(window).bind('resize', function(event) {

		});
	</script>

</body>
</html>
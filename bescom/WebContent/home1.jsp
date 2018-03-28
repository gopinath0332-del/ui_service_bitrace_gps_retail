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

<title>BESCOM - Home</title>
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/icon.css"
	rel="stylesheet">
<!-- Bootstrap -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap.min.css"
	rel="stylesheet">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
	rel="stylesheet">
<!-- Custom Theme Style -->
<link
	href="${pageContext.request.contextPath}/resources/resources/build/css/custom.min.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/style.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/menubar.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/components.css"
	rel="stylesheet">
<style>
.alert {
	padding: 20px;
	background-color: #f44336;
	color: white;
	opacity: 1;
	transition: opacity 0.6s;
	margin-bottom: 15px;
	width: 300px;
	float: right;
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
.dataTables_scrollBody
{
max-width:98%;
}
.back-gr {
	background-color: rgba(0, 0, 0, 0.48) !important;
	border-radius: 20px;
}

.taaa thead {
	background-color: #4dd6de;
	color: #fff;
}

.dataTables_scroll .dataTables_scrollBody th, .dataTables_scroll .dataTables_scrollBody td{
	white-space: normal;
}

.dataTables_scroll .dataTables_scrollHead th, .dataTables_scroll .dataTables_scrollHead td{
	white-space: normal;
	vertical-align: middle;
}

.dataTables_scrollHeadInner {
	background: #4dd6de;
}

#vehicleStatusInfo::-webkit-scrollbar {
    width: 1em;
}
img.rotate-marker{
	animation: rotate 5s infinite;
	-webkit-animation: rotate 5s infinite;
	animation-delay: -2s;
}
@-webkit-keyframes rotate {
	0% { transform: rotateY(0deg); }
	10% { transform: rotateY(180deg); }
	20% { transform: rotateY(360deg); }
	100% { transform: rotateY(360deg); }
}
@keyframes rotate {
	0% { transform: rotateY(0deg); }
	10% { transform: rotateY(180deg); }
	20% { transform: rotateY(360deg); }
	100% { transform: rotateY(360deg); }
}

</style>
</head>

<body style="overflow-x: hidden; overflow-y: hidden;" id="dy">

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
											background: #4dd6de;href="${pageContext.request.contextPath}/vehiclemapping">Vehicle</a></li>
										<li><a
											href="${pageContext.request.contextPath}/employeemapping">Employee</a></li>
										<li><a
											href="${pageContext.request.contextPath}/groupmapping">Group</a></li>
										<li><a href="${pageContext.request.contextPath}/uservehicles">User Vehicles</a></li>
										<li><a
											href="${pageContext.request.contextPath}/addSosNumber">SOS
												Number</a></li>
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

					<a href="${pageContext.request.contextPath}/home"> <i
						class="fa fa-home" aria-hidden="true"
						style="color: #fff; font-size: 28px; margin-top: 12px;"></i></a>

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

	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">
	<div class="container">
		<div class="main_container">
			<div class="row">
				<div id="alerts" style="border: 0"></div>
				<div class="col-md-12   col-sm-12 col-xs-12 pad-00">
					<div class="col-md-9 col-sm-9 col-xs-9 pad-00">
						<div id="map"
							style="width: 100%; height: 90vh !important; overflow: visible;"></div>
					</div>

					<div class="col-md-3  col-sm-3 col-xs-3  pad-00"
						style="height: 90vh; background: #fff;">
						<div class="col-md-12  col-sm-12 col-xs-12  pad-00" id="countTableDetails">
							<!-- Media library -->
							<div class="panel panel-white" style="overflow: auto;">

								<table id="vehicleStatusCount"
									class="table table-striped media-library table-lg taaa tablett">
									<thead>
										<tr>
											<th><input type="checkbox" id="allOption"
												checked="checked" class="styled" onclick="toggle(this);"></th>
											<th>Icon</th>
											<th>Status</th>
											<th>Count</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td><input type="checkbox" class="styled"
												name="viewMarker" checked="checked" id="offOption"
												onclick="checkBoxClicked(this);"></td>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/redStatus.png"
												alt="" class="img-rounded img-preview"></td>
											<td><div>OFF</div></td>
											<td><div id="stopCount">0</div></td>
										</tr>
										<tr>
											<td><input type="checkbox" class="styled"
												name="viewMarker" checked="checked" id="runningOption"
												onclick="checkBoxClicked(this);"></td>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/greenStatus.png"
												alt="" class="img-rounded img-preview"></td>
											<td><div>RUNNING</div></td>
											<td><div id="runningCount">0</div></td>
										</tr>
										<tr>
											<td><input type="checkbox" class="styled"
												name="viewMarker" checked="checked" id="idleOption"
												onclick="checkBoxClicked(this);"></td>
											<td><img
												src="${pageContext.request.contextPath}/resources/resources/images/blueStatus.png"
												alt="" class="img-rounded img-preview"></td>
											<td><div>IDLE</div></td>
											<td><div id="idleCount">0</div></td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>

						<div class="col-md-12  col-sm-12 col-xs-12  pad-00" id="detailsTableId">
							<!-- Media library -->
							<div class="panel panel-white">
								<table id="vehicleStatusInfo"
									class="table table-striped media-library table-lg taaa"
									style="">
									<thead>
										<tr>
											<th>Icon</th>
											<th>Status</th>
											<th>Count</th>
										</tr>
									</thead>
								</table>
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
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/common.js"></script>
	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script
		src="http://maps.google.com/maps/api/js?key=AIzaSyC3CtQDjwYnSrh_4wNfYbPaM4syRrC93FM"
		type="text/javascript"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/datatables.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/tab.js"></script>

	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/dashboard.js"></script>

</body>

</html>
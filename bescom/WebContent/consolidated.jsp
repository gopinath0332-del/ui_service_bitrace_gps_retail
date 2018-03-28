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

<title>BESCOM - Consolidated Report</title>
<!-- Bootstrap -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/css/bootstrap.min.css"
	rel="stylesheet">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/menubar.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/daterangepicker.min.css"
	rel="stylesheet">
<link href="${pageContext.request.contextPath}/resources/resources/css/menu.css" rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/table/css/jquery.dataTables.min.css"
	rel="stylesheet">

<style>
.inner {
	width: 100%;
	height: 55vh;
	overflow: auto;
	padding: 45px;
}

.nav:after, .nav:before {
	content: none !important;
}

.nav {
	display: table;
	table-layout: fixed;
	border-collapse: separate;
}

.report-btn li {
	display: table-cell;
	float: none;
	width: 1%;
	padding: 6px 0px;
	margin-bottom: 0;
	font-size: 14px;
	font-weight: 400;
	line-height: 1.42857143;
	text-align: center;
	white-space: nowrap;
	vertical-align: middle;
	-ms-touch-action: manipulation;
	touch-action: manipulation;
	cursor: pointer;
	-webkit-user-select: none;
	-moz-user-select: none;
	-ms-user-select: none;
	user-select: none;
	background-image: none;
	border: 1px solid transparent;
	border-radius: 4px;
}

.report-btn a {
	background: #00A66A;
	color: #FFFFFF;
	border: 1px solid #0068BD;
	padding: 10px 50px !important;
}

.report-btn a:hover {
	background: #FF0000;
	color: #000000
}

.report-btn a:active {
	background: #00FF00;
}

.report-btn a:focus {
	background: #0000FF
}

.report-btn:visited {
	background: #00FF00;
}

.nav>li>a:focus, .nav>li>a:hover {
	text-decoration: none;
	color: #fff;
	background-color: #003a6b;
}

.loader {
	border: 16px solid #f3f3f3;
	border-radius: 50%;
	border-top: 16px solid blue;
	border-bottom: 16px solid blue;
	width: 120px;
	height: 120px;
	-webkit-animation: spin 2s linear infinite;
	animation: spin 2s linear infinite;
}

.pad-00 {
	padding: 0px 0px !important;
}
</style>
</head>
<body style="overflow-x: hidden; overflow-y: hidden;">

	<section class="header-fixed">
		<div class="container-fluid">
		<div class="col-md-1  col-sm-1 col-xs-1 pad-00">
		
			<div class="col-md-6  col-sm-6 col-xs-6 pad-00">
				<a href="#menu" id="toggle"> <i class="fa fa-bars dropdown-toggle" id="menu-click" data-toggle="dropdown"></i>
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
	
	<div class="container ">
		<div class="main_container">
			<div class="row">
				<div class="col-md-12">
					<div class="col-md-12">
						<div class="currentDate" style="text-align: right;"></div>
					</div>
				</div>
			</div>
			<div class="row" style="margin-top: 20px;">
				<div class="row tile_count">
					<div class="col-md-2 col-sm-4 col-xs-6">
						<div class="form-group">
							<label for="email">Group</label>
							<div class='input-group date'>
								<select class="form-control" id="groupidveh"
									style="border-radius: 10px 10px 10px 10px;">
									<option>Select Group</option>
								</select>
							</div>
						</div>
					</div>
					<div class="col-md-2 col-sm-4 col-xs-6">
						<div class="form-group">
							<label for="email">Subgroup</label>
							<div class='input-group date'>
								<select class="form-control" id="subgroupidveh"
									style="border-radius: 10px 10px 10px 10px;">
									<option>Select Subgroup</option>
								</select>
							</div>
						</div>
					</div>
					<div class="col-md-2 col-sm-4 col-xs-6">
						<div class="form-group">
							<label for="email">From date:</label>
							<div class='input-group date'>
								<input type='text' name="daterange" class="form-control"
									id="startdate" />
							</div>
						</div>
					</div>
					<div class="col-md-2 col-sm-4 col-xs-6">
						<div class="form-group">
							<label for="email">To date:</label>
							<div class='input-group date'>
								<input type='text' name="daterange" class="form-control"
									id="enddate" />
							</div>
						</div>
					</div>
					<div class="col-md-2 col-sm-4 col-xs-6">
						<div class="form-group">
							<label for="email">&nbsp;</label>
							<div class='input-group date'>
								<button type="button" onclick="getDataForDate()"
									class="btn btn-primary" id="go">Submit</button>
							</div>
						</div>
					</div>
					<div class="col-md-2 col-sm-4 col-xs-6"></div>
				</div>
				<div class=" well well-sm  bg-white borderZero" uib-dropdown>
					<div
						class="btn-group date-block btn-group-justified font-small dropdown"
						data-toggle="buttons">
						<ul
							class="btn-group date-block btn-group-justified font-small dropdown nav nav-pills report-btn"
							data-toggle="buttons">
							<li class="active" id="movingActive"
								style="font-size: 12px; border-radius: 0;"><a href="#"
								onclick="movingDataView()" data-toggle="tab">Moving</a></li>
							<li style="font-size: 12px;" id="idleActive"><a href="#"
								onclick="idleDataView()" data-toggle="tab">Idle</a></li>
							<li style="font-size: 12px;" id="stopActive"><a href="#"
								onclick="stopDataView()" data-toggle="tab">Parking</a></li>
							<li style="font-size: 12px;" id="overspeedActive"><a href="#"
								onclick="overSpeedDataView()" data-toggle="tab">Over speed</a></li>
							<li style="font-size: 12px;" id="stopActive"><a href="#"
								onclick="boundaryDataView()" data-toggle="tab">Boundary</a></li>
							<li style="font-size: 12px;" id="Geo"><a href="#"
								onclick="sosDataView()" data-toggle="tab">SOS</a></li>
						</ul>
					</div>
				</div>
				<div id="myTabContent" class="tab-content">
					<div class="tab-pane fade active in" id="home">
						<div class="row">
							<div class="col-sm-12 inner">
								<div class="card-box table-responsive" id="table1Id">
									<table id="testing1" class="table table-striped table-bordered" style="width:100%;" >
									</table>
								</div>
								<div class="card-box table-responsive" style="display:none" id="table2Id" >
									<table id="testing2" class="table table-striped table-bordered" style="width:100%;">
									</table>
								</div>
								<div class="card-box table-responsive" style="display:none" id="table3Id" >
									<table id="testing3" class="table table-striped table-bordered" style="width:100%;">
									</table>
								</div>
								<div class="card-box table-responsive" style="display:none" id="table4Id">
									<table id="testing4" class="table table-striped table-bordered" style="width:100%;">
									</table>
								</div>
								<div class="card-box table-responsive" style="display:none" id="table5Id">
									<table id="testing5" class="table table-striped table-bordered" style="width:100%;">
									</table>
								</div>
								<div class="card-box table-responsive" style="display:none" id="table6Id">
									<table id="testing6" class="table table-striped table-bordered" style="width:100%;">
									</table>
								</div>
								<div id="loaderid" class="loader" style="display: none;"></div>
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
		src="${pageContext.request.contextPath}/resources/resources/js/menu/datatables.min.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/tab.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/jquery/moment.js"></script> 
	<script
		src="${pageContext.request.contextPath}/resources/resources/jquery/daterangepicker.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/consolidated.js"></script>  
</body>

</html>
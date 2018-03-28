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
<title>BESCOM - Group Report</title>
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
	href="${pageContext.request.contextPath}/resources/resources/css/menu.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/table/css/jquery.dataTables.min.css"
	rel="stylesheet">
<link
	href="${pageContext.request.contextPath}/resources/resources/css/AdminLTE.min.css"
	rel="stylesheet">

<style>
	.inner {
		width: 100%;
		height: 40vh;
		overflow: auto;
		padding : 45px;
	}
	.button {
	  background-color: #ff0000;
	  -webkit-border-radius: 10px;
	  border-radius: 10px;
	  border: none;
	  color: #FFFFFF;
	  cursor: pointer;
	  display: inline-block;
	  font-family: Arial;
	  font-size: 20px;
	  padding: 5px 10px;
	  text-align: center;
	  text-decoration: none;
	}
	
	@-webkit-keyframes glowing {
	  0% { background-color: #ff0000; -webkit-box-shadow: 0 0 3px #004A7F; }
	  50% { background-color: #ff0000; -webkit-box-shadow: 0 0 10px #0094FF; }
	  100% { background-color: #004A7F; -webkit-box-shadow: 0 0 3px #004A7F; }
	}
	
	@-moz-keyframes glowing {
	  0% { background-color: #ff0000; -moz-box-shadow: 0 0 3px #004A7F; }
	  50% { background-color: #ff0000; -moz-box-shadow: 0 0 10px #0094FF; }
	  100% { background-color: #004A7F; -moz-box-shadow: 0 0 3px #004A7F; }
	}
	
	@-o-keyframes glowing {
	  0% { background-color: #ff0000; box-shadow: 0 0 3px #004A7F; }
	  50% { background-color: #ff0000; box-shadow: 0 0 10px #0094FF; }
	  100% { background-color: #004A7F; box-shadow: 0 0 3px #004A7F; }
	}
	
	@keyframes glowing {
	  0% { background-color: #ff0000; box-shadow: 0 0 3px #004A7F; }
	  50% { background-color: #ff0000; box-shadow: 0 0 10px #0094FF; }
	  100% { background-color: #004A7F; box-shadow: 0 0 3px #004A7F; }
	}
	
	.button {
	  -webkit-animation: glowing 1500ms infinite;
	  -moz-animation: glowing 1500ms infinite;
	  -o-animation: glowing 1500ms infinite;
	  animation: glowing 1500ms infinite;
	}
	
	body{
    	background-color: #ecf0f5;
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

	<div class="container" style="width: 100%;">
		<div class="row">
			<div class="col-md-12">
				<div class="col-md-12">
					<div class="currentDate" style="text-align: right;"></div>
				</div>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<div class="col-md-2 col-sm-4 col-xs-6">
					<div class="form-group">
						<label for="group">&nbsp;</label>
						<div class='input-group date'>
							<select class="form-control" id="groupid"
								style="border-radius: 10px 10px 10px 10px;">
								<option>Select Group</option>
							</select>
						</div>
					</div>
				</div>
				<div class="col-md-2 col-sm-4 col-xs-6">
					<div class="form-group">
						<label for="group">&nbsp;</label>
						<div class='input-group date'>
							<select class="form-control" id="subgroupid"
								style="border-radius: 10px 10px 10px 10px;">
								<option>Select Subgroup</option>
							</select>
						</div>
					</div>
				</div>
				<div class="col-md-2 col-sm-4 col-xs-6">
					<div class="form-group">
						<label for="email">&nbsp;</label>
						<div class='input-group date'>
							<button type="button" onclick="getGroupData()"
								class="btn btn-primary" id="go">Submit</button>
						</div>
					</div>
				</div>
			</div>
		</div>

		<section class="content">
			<div class="row">
				<div id="total_device"></div>
				<div id="online_device"></div>
				<div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-blue"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/device.png" width="70px" height="70px" alt="" /></i></span>

						<div class="info-box-content">
							<span class="info-box-text">TOTAL DEVICES</span> <span
								class="info-box-number"><div id="totalid">0</div></span>
						</div>
					</div>
				</div>
				
				<div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-yellow"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/online.png" width="70px" height="70px" alt="" /></i></span>

						<div class="info-box-content">
							<span class="info-box-text">ONLINE</span> <span
								class="info-box-number"><div id="onlineid">0</div></span>
						</div>
					</div>
				</div>

				<div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-green"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/vechile_1.png" width="70px" height="70px" alt="" /></i></span>

						<div class="info-box-content">
							<span class="info-box-text">RUNNING</span> <span
								class="info-box-number"><div id="movingid">0</div></span>
						</div>
					</div>
				</div>

				<div class="clearfix visible-sm-block"></div>
				<div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-orange"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/vechile_1.png" width="70px" height="70px" alt="" /></i></span>

						<div class="info-box-content">

							<span class="info-box-text"><div>IDLE</div></span> <span
								class="info-box-number" id="idleid">0</span>
						</div>
					</div>
				</div>
				
				<div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-red"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/parking.png" width="70px" height="70px" alt="" /></i></span>
						<div class="info-box-content">
							<span class="info-box-text"><div>OFF</div></span> <span
								class="info-box-number" id="parkid">0</span>
						</div>
					</div>
				</div>

				<%-- <div class="col-md-3 col-sm-6 col-xs-12">
					<div class="info-box">
						<span class="info-box-icon bg-red"><i class="icon"><img
								src="${pageContext.request.contextPath}/resources/resources/images/icon/alarm.png" width="70px" height="70px" alt="" /></i></span>

						<div class="info-box-content">

							<span class="info-box-text"><div>ALARM</div></span> <span
								class="info-box-number" id="alarmId">0</span>
						</div>
					</div>
				</div> --%>
			</div>

			<div id="myTabContent" class="tab-content">
				<div class="tab-pane fade active in" id="home">
					<div class="row">
						<div class="col-sm-12 inner">
							<div class="card-box table-responsive">
								<table id="groupTable" class="table table-striped table-bordered">
								</table>
								<div id="loaderid" class="loader" style="display: none"></div>
							</div>
						</div>
					</div>
				</div>
			</div>

		</section>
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
		src="${pageContext.request.contextPath}/resources/resources/js/groupdashboard.js"></script>
</body>

</html>
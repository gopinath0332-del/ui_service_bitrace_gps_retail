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
<title>BESCOM - Boundary</title>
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
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/user_reg.css"
	rel="stylesheet">
<style>
.pad-00 {
	padding: 0px 0px !important;
}
.usermodal .modal-dialog {
	width: 25%;
	margin-left:960px;
	top:120px;
}
#dropdown-right span {
	font-size: 24px;
	margin-top: -4px;
	color: #fff;
	float: right;
}
.menu-right-toggle {
	color: #fff;
}
.col-form-label {
    font-weight: bolder;
    top: 8px;
    bottom: 10px;
}
.fade {
    opacity: 0;
    background: transparent;
    transition:2s;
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

	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">
	<div class="container">
		<div class="main_container">
			<!-- <div class="modal fade usermodal" id="myModal" role="dialog">
				<div class="modal-dialog"> -->
					<div class="modal-content" id="md-bound" style="display:block;" >
						<div class="modal-header" id="md-header">
							<button type="button" class="close" data-dismiss="modal" onclick="menuStatus()" id="md-close">&times;</button>
							<h4 class="modal-title" id="md-title">Select vehicle to set boundary</h4>
						</div>
						<div class="modal-body">
							<div class="container">
								<div class="row">
									<div id="message"
										style="font-size: 15px; height: 34px; width: 100%; text-align: center;"></div>
									<div class="col-lg-12">
										<div class="col-sm-12">
											<div class="form-group row">
												<select style="height: 31px;" class="form-control"
													id="groupList">
												</select> <input type="hidden" value="0" name="boundaryId"
													id="boundaryId">
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<select style="height: 31px;" class="form-control"
													id="subGroupList">
													<option value="0">Select Subgroup</option>
												</select>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<select style="height: 31px;" class="form-control"
													id="vehicleList">
													<option value="0">Select Vehicle</option>
												</select>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<label for="radius" class="col-sm-6 col-form-label"
													style="font-size: 11px;">Enter Radius (in metres)</label>
												<div class="col-sm-6">
													<div class="form-group row">
														<input style="height: 31px;" type="text"
															class="form-control" id="radius" placeholder="Radius" />
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-12">
											<div class="form-group row">
												<input type="hidden" name="latValue" id="latValue">
												<input type="hidden" name="langValue" id="langValue">
												<!-- <button style="height: 31px;" class="btn btn-default"
													 id="setBoundary" type="button">submit</button> -->
												<button type="button" id="setBoundary"
													class="btn btn-default button-create"
													style="width: 100%; border-radius: 5px 5px 5px 5px;">
													Submit</button>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				<!-- </div>
			</div> -->
			<div class="row">
				<div class="col-md-12 pad-00">
					<div class="col-md-12 pad-00">
						<button class="btn btn-primary" type="button"
							onclick="viewSelectVehicle()"
							style="position: absolute; padding: 4px 0px; top: 9px; right: 115px; box-shadow: 3px 3px 9px 3px #807d5c; background-color: #fff; width: 30px; height: 30px; z-index: 1000;">
							<i class="fa fa-search" style="color: #000;"></i>
						</button>
						<div id="map"
							style="width: 100%; height: 90vh !important; overflow: visible;"></div>
						<canvas class="canvas" id="myCanvas" width="250" height="200"
							style="position: absolute; bottom: 5px; right: 40px;">
						</canvas>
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
	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/common.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/boundary.js"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script
		src="http://maps.google.com/maps/api/js?key=AIzaSyBdTxcjTX9XQz_IXj-Qb3SOtugVTidfBmk"
		type="text/javascript"></script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/locationpicker.jquery.min.js"></script>

</body>
</html>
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
<title>BESCOM - GROUP</title>
<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/common.css"
	rel="stylesheet">
<!-- Bootstrap -->
<link rel="stylesheet"
	href="${pageContext.request.contextPath}/resources/resources/bootstrap/css/bootstrap.min.css">
<!-- Font Awesome -->
<link
	href="${pageContext.request.contextPath}/resources/resources/vendors/font-awesome/css/font-awesome.min.css"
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
th {
	text-align: center;
}
.inner {
 width:100%; height:400px; overflow:auto;
}
</style>
</head>
<body  style="overflow-x: hidden;overflow-y: hidden;">

<section class="header-fixed">
<div class="container-fluid">
<div class="col-md-1">
<a href="#menu" id="toggle"><span></span></a>

<div id="menu">
    <ul id="menu-left-toggle" class="dropdown">
    <li><a href="${pageContext.request.contextPath}/dashboard">Home</a></li>
    <li><a href="javascript:viewDashboard()">Dashboard</a></li>
	  <li class="divider"></li>
    <li><a href="${pageContext.request.contextPath}/track1">Track</a></li>
	  <li><a href="${pageContext.request.contextPath}/trace">Trace</a></li>
	   <li class="divider"></li>
	    <li onclick="showadminmenu()"><span>Administration</span></li>
<div id="admin-click">
		    <li><a href="${pageContext.request.contextPath}/vehiclemapping">Vechicle</a></li>
			  <li><a href="${pageContext.request.contextPath}/employeemapping">Employee</a></li>
			    <li><a href="${pageContext.request.contextPath}/groupmapping">Group</a></li>
		 </div>
		          <li class="divider"></li>

          <li onclick="showadminmenum()"> <span>Management</span></li>
		 				 <div id="admin-clickm"> 
		  <li><a href="${pageContext.request.contextPath}/employee">Employee</a></li>
		    <li><a href="${pageContext.request.contextPath}/vehicle">Vechicle</a></li>
			  <li><a href="${pageContext.request.contextPath}/group">Group</a></li>
			   <li><a href="${pageContext.request.contextPath}/subgroup">Subgroup</a></li>
			    <li><a href="${pageContext.request.contextPath}/action">Action</a></li>
				  <li><a href="${pageContext.request.contextPath}/device">Device</a></li>
				     
				  </div>
				     <li class="divider"></li>
  </ul>
</div>
</div>
<div class="col-md-2" id="logo">
<img src="${pageContext.request.contextPath}/resources/resources/images/bes.png"  class="img-responsive">
</div>
<div class="col-md-6 main-heading center">
<p>Vechile Tracking System</p>
</div>
<div class="col-md-2" id="username">
<span>Username</span>
</div>
<div class="col-md-1" id="dropdown-right">
<li class="dropdown" id="cog-right">
        <a class="dropdown-toggle" data-toggle="dropdown" href="#"><span><i class="fa fa-cog fa-6" aria-hidden="true"></i></span>
       </a>
        <ul class="dropdown-menu" id="menu-right-toggle" style="padding:0;">
         <span>Settings</span>
          <li><a target=_blank 
						href="${pageContext.request.contextPath}/resources/resources/helpdocument/Tracking_Application_Help.pdf">Help</a></li>
          <li><a href="#">Logout</a></li>
		  <li class="divider"></li>
		      <li><a href="#">About VTS</a></li>
			  </li>
        </ul>
</div>
</div>
</section>

	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">
	
	<div class="container" style="height: 100%; background: #fff;">
		<div class="main_container">
			<div id="bodyContent"	style="height: 100% !important;">
			<div class="container-fluid" style="background: #2A3F54;">
		
	</div>
				<div class="clearfix"></div>
				<div class="row"
					style="height: 100%; background: #fff;">
					<div class="col-md-12 text-center">
						<div id="exTab1" class="container">
							<div id="message"
								style="font-size: 15px; height: 34px; width: 100%; text-align: center; margin-top: 20px;"></div>
							<div class="tab-content clearfix">
								<div class="tab-pane active" id="1a" style="background: #fff;">
									<div class="container-fluid">
										<div class="row">
											<div class="col-md-12">
												<div class="col-md-2"></div>
												<div class="col-md-3">
													<input type="text" class="form-control"
														placeholder="Group Name" id="groupName" maxlength="100"
														required style="border-radius: 5px 5px 5px 5px;" /> <input
														type="hidden" value="0" name="groupId" id="groupId">
												</div>
												<div class="col-md-2">
													<button type="button" id="createGroup" class="btn"
														style="background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Create</button>

													<button type="button" id="updateGroup" class="btn"
														style="display: none; background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Update</button>
												</div>
												<div class="col-md-2">
													<button type="button" onclick="clearGroup()"
														id="clearGroup" class="btn"
														style="background-color: deepskyblue; color: white; width: 100%; border-radius: 5px 5px 5px 5px;">
														Clear</button>
												</div>
												<div class="col-md-3"></div>
											</div>
										</div>
										<br> <br>
										<div class="inner"
											style="border: 1px solid #ddd; padding: 30px 30px 0px 30px;">
											<table id="groupTable" class="display" width="100%" >
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			</div>
			</div>
			<div class="dock" id="dock2">
            	<div class="footer1"
						style="background: #2a3f54; bottom: 0px; height: 29px; padding: 7px;">
						<div class="col-md-12">
							<span
								style="color: #fff; text-align: center; margin-top: 10px; font-weight: bold;">Powered
								by Bitrace Technologies</span>
						</div>
					</div>
            </div>
		
	

	<!-- jQuery -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/jquery/dist/jquery.min.js"></script>

	<!-- Bootstrap -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/bootstrap/dist/js/bootstrap.min.js"></script>
	
	<!-- Datatables -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/vendors/datatable/datatables.net/js/jquery.dataTables.min.js"></script>

	<!-- Custom Theme Scripts -->
	<script
		src="${pageContext.request.contextPath}/resources/resources/build/js/custom.min.js"></script>
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/group.js">
	</script>
	
	<script type="text/javascript"
		src="${pageContext.request.contextPath}/resources/resources/js/common.js">
	</script>
	<script
		src="${pageContext.request.contextPath}/resources/resources/js/menu/interface.js"></script>

	<script>
		jQuery.curCSS = function(element, prop, val) {
			return jQuery(element).css(prop, val);
		};

		$(document).ready(function() {
			showGroupList();
		});
		
		
	</script>

</body>
</html>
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

<!-- Custom Theme Style -->
<link
	href="${pageContext.request.contextPath}/resources/resources/css/custom.min.css"
	rel="stylesheet">

<link
	href="${pageContext.request.contextPath}/resources/resources/css/menu/style1.css"
	rel="stylesheet">

<link href="${pageContext.request.contextPath}/resources/resources/css/simple-line-icons.min.css" rel="stylesheet"
	type="text/css" />
	
<!-- END GLOBAL MANDATORY STYLES -->

<link href="${pageContext.request.contextPath}/resources/resources/css/bootstrap-fileinput.css" rel="stylesheet"
	type="text/css" />
	
<!-- BEGIN PAGE LEVEL PLUGINS -->
<link href="${pageContext.request.contextPath}/resources/resources/css/profile.min.css" rel="stylesheet" type="text/css" />
<!-- END PAGE LEVEL PLUGINS -->

<!-- BEGIN THEME GLOBAL STYLES -->
<link href="${pageContext.request.contextPath}/resources/resources/css/components-md.min.css" rel="stylesheet"
	id="style_components" type="text/css" />
	
<link href="${pageContext.request.contextPath}/resources/resources/css/plugins-md.min.css" rel="stylesheet" type="text/css" />
<!-- END THEME GLOBAL STYLES -->

<!-- BEGIN THEME LAYOUT STYLES -->
<link href="${pageContext.request.contextPath}/resources/resources/css/layout.min.css" rel="stylesheet" type="text/css" />	

<style type="text/css">
th {
	text-align: center;
}
</style>
</head>
<body style="overflow-x: hidden;" >
	<input type="hidden" value="${userObject.userName}" name="userName" id="userName" >
	<input type="hidden" value="${pageContext.request.contextPath}"
		name="fullURL" id="fullURL">
	<div class="container body">
		<div class="main_container"  >
			<div id="bodyContent" style="height:100vh !important;overflow:visible;overflow-x: hidden;">
				<div class="row">
					<div class="col-md-12">
						<!-- BEGIN PROFILE SIDEBAR -->
						<div class="profile-sidebar">
							<!-- PORTLET MAIN -->
							<div class="portlet light profile-sidebar-portlet ">
								<!-- SIDEBAR USERPIC -->
								<div class="profile-userpic">
									<img src="${pageContext.request.contextPath}/ImageServlet?userName=${userObject.profilePic}" class="img-responsive" alt="">
								</div>
								<!-- END SIDEBAR USERPIC -->
								<!-- SIDEBAR USER TITLE -->
								<div class="profile-usertitle">
									<div class="profile-usertitle-name">${userObject.firstName}&nbsp;${userObject.lastName}</div>
									<div class="profile-usertitle-job">${userObject.occupation}</div>
								</div>
								<!-- END SIDEBAR USER TITLE -->
							</div>
							<!-- END PORTLET MAIN -->
						</div>
						<!-- END BEGIN PROFILE SIDEBAR -->
						<!-- BEGIN PROFILE CONTENT -->
						<div class="profile-content">
							<div class="row">
								<div class="col-md-12">
									<div class="portlet light ">
										<div class="portlet-title tabbable-line">
											<div class="caption caption-md">
												<i class="icon-globe theme-font hide"></i> <span
													class="caption-subject font-blue-madison bold uppercase">Profile
													Account</span>
											</div>
											<ul class="nav nav-tabs">
												<li class="active"><a href="#tab_1_1" data-toggle="tab">Personal
														Info</a></li>
												<li><a href="#tab_1_2" data-toggle="tab">Change
														Profile Photo</a></li>
												<li><a href="#tab_1_3" data-toggle="tab">Change
														Password</a></li>
											</ul>
										</div>
										<div class="portlet-body">
											<div id="message" style ="font-size: 15px;height: 34px;width: 100%;text-align: center;margin-top: 20px;"></div>
											<div class="tab-content">
												<!-- PERSONAL INFO TAB -->
												<div class="tab-pane active" id="tab_1_1">
													<div class="form-group">
														<label class="control-label">First Name</label> <input
															type="text" placeholder="First Name" id="firstName" value="${userObject.firstName}" class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">Last Name</label> <input
															type="text" placeholder="Last Name" id="lastName" value="${userObject.lastName}" class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">Mobile Number</label> <input
															type="text" placeholder="Mobile Number" id="mobileNumber" value="${userObject.mobile}" 
															class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">Occupation</label> <input
															type="text" placeholder="Occupation" id="occupation" value="${userObject.occupation}"  
															class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">E-mail</label> <input
															type="text" placeholder="E-mail" id="email" value="${userObject.email}"  
															class="form-control">
													</div>
													<div class="margiv-top-10">
														<a href="#" onclick="submitProfile()" class="btn green"> Save
															Changes </a> <a href="javascript:;" class="btn default">
															Cancel </a>
													</div>
												</div>
												<!-- END PERSONAL INFO TAB -->
												<!-- CHANGE AVATAR TAB -->
												<div class="tab-pane" id="tab_1_2">
													<form method="POST" id="myForm" action="uploadFile" enctype="multipart/form-data">
														<input type="hidden" value="${userObject.userName}" name="userName"  >
														<div class="form-group">
															<div class="fileinput fileinput-new"
																data-provides="fileinput">
																<div class="fileinput-new thumbnail" 
																	style="width: 200px; height: 150px;">
																	<img 
																		src="http://www.placehold.it/200x150/EFEFEF/AAAAAA&amp;text=no+image"
																		alt="">
																</div>
																<div
																	class="fileinput-preview fileinput-exists thumbnail"
																	style="max-width: 200px; max-height: 150px;" ></div>
																<div>
																	<span class="btn default btn-file"> <span
																		class="fileinput-new"> Select image </span> <span
																		class="fileinput-exists"> Change </span> <input
																		id="imgFile" type="file" name="file" >
																	</span> <a href="javascript:;"
																		class="btn default fileinput-exists"
																		data-dismiss="fileinput"> Remove </a>
																</div>
															</div>
															<div class="clearfix margin-top-10">
																<span class="label label-danger">NOTE! </span> <span>Attached
																	image thumbnail is supported in Latest Firefox, Chrome,
																	Opera, Safari and Internet Explorer 10 only </span>
															</div>
														</div>
														<div class="margin-top-10">
															<a href="#" onclick="uploadImg()" class="btn green"> Submit </a> <a
																href="javascript:;" class="btn default"> Cancel </a>
														</div>
													</form>
												</div>
												<!-- END CHANGE AVATAR TAB -->
												<!-- CHANGE PASSWORD TAB -->
												<div class="tab-pane" id="tab_1_3">
													<div class="form-group">
														<label class="control-label">Current Password</label> <input
															type="password" id="currentPassword" class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">New Password</label> <input
															type="password" id="newPassword" class="form-control">
													</div>
													<div class="form-group">
														<label class="control-label">Confirm Password</label>
														<input type="password" id="confirmPassword" class="form-control">
													</div>
													<div class="margin-top-10">
														<a href="#" onclick="changePassword()" class="btn green"> Change
															Password </a> <a href="javascript:;" class="btn default">
															Cancel </a>
													</div>
												</div>
												<!-- END CHANGE PASSWORD TAB -->
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<!-- END PROFILE CONTENT -->
					</div>
				</div>
			</div>
			<div class="dock" id="dock2">
            	<div class="dock-container2">
            	 <a class="dock-item2" href="${pageContext.request.contextPath}/dashboard"><span style="color: #000;">Home</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/home.png" alt="rss" /></a> 
              		<a class="dock-item2" href="javascript:viewDashboard()"><span style="color: #000;">Dashboard</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/dashboard.png" alt="links" /></a> 
              		<a class="dock-item2" href="${pageContext.request.contextPath}/track1"><span style="color: #000;">Track</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/track.png" alt="rss" /></a> 
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/trace"><span style="color: #000;">Trace</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/trace.png" alt="rss" /></a>  
                  	<%-- <a class="dock-item2" href="${pageContext.request.contextPath}/boundary"><span style="color: #000;">Boundary</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/boundary.png" alt="rss" /></a> --%>             
                 <%--  	<a class="dock-item2" href="${pageContext.request.contextPath}/master"><span style="color: #000;">Master</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/master.png" alt="calendar" /></a> --%> 
                  	<a class="dock-item2" href="${pageContext.request.contextPath}/menu"><span style="color: #000;">Menu</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/master.png" alt="calendar" /></a> 
                  	<%-- <a class="dock-item2" href="${pageContext.request.contextPath}/mapping"><span style="color: #000;">Mapping</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/mapping.png" alt="links" /></a>  --%>
              		<c:if test = "${userObject.userType.name == 'admin'}">
              		<a class="dock-item2" href="${pageContext.request.contextPath}/registration"><span style="color: #000;">User Registration</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/register.png" alt="links" /></a> 
              		</c:if>
              		<a class="dock-item2"
						href="${pageContext.request.contextPath}/profile"><span style="color: #000;">Profile</span><img
						src="${pageContext.request.contextPath}/resources/resources/images/menu/profile.png"
						alt="links" /></a>
              		<a class="dock-item2" href="javascript:logout()"><span style="color: #000;">Logout</span><img src="${pageContext.request.contextPath}/resources/resources/images/menu/logout.png" alt="links" /></a> 
            	</div>
            </div>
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
		src="${pageContext.request.contextPath}/resources/resources/js/common.js"> </script>
	
	<script src="${pageContext.request.contextPath}/resources/resources/js/menu/interface.js"></script>
	
	<script src="${pageContext.request.contextPath}/resources/resources/js/js.cookie.min.js" type="text/javascript"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/jquery.slimscroll.min.js" type="text/javascript"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/jquery.blockui.min.js" type="text/javascript"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/bootstrap-switch.min.js" type="text/javascript"></script>
	<!-- END CORE PLUGINS -->
	<script src="${pageContext.request.contextPath}/resources/resources/js/bootstrap-fileinput.js" type="text/javascript"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/jquery.sparkline.min.js" type="text/javascript"></script>
	<!-- BEGIN THEME GLOBAL SCRIPTS -->

	<script src="${pageContext.request.contextPath}/resources/resources/js/app.min.js" type="text/javascript"></script>
	<!-- END THEME GLOBAL SCRIPTS -->
	<!-- BEGIN PAGE LEVEL PLUGINS -->
	<script src="${pageContext.request.contextPath}/resources/resources/js/profile.min.js" type="text/javascript"></script>
	<!-- END PAGE LEVEL PLUGINS -->

	<!-- BEGIN THEME LAYOUT SCRIPTS -->
	<script src="${pageContext.request.contextPath}/resources/resources/js/layout.min.js" type="text/javascript"></script>
	<script src="${pageContext.request.contextPath}/resources/resources/js/scripts/demo.min.js" type="text/javascript"></script>

	<script src="${pageContext.request.contextPath}/resources/resources/js/profile.js" type="text/javascript"></script>
	
	<script>
		jQuery.curCSS = function(element, prop, val) {
		    return jQuery(element).css(prop, val);
		};
		$(document).ready(function() {
			
			
		});
	
		$(window).bind('resize', function(event) {
			
		});
	</script>
</body>
</html>

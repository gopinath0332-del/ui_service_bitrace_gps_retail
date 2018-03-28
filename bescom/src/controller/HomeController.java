package controller;

import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Enumeration;
import java.util.List;
import java.util.Map;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import impl.BoundaryImpl;
import impl.DetailsImpl;
import impl.ExportData;
import impl.LoginValidation;
import impl.NotificationImpl;
import impl.ProfileImpl;
import impl.UserImpl;
import model.AlarmCounts;
import model.Boundary;
import model.ChangePassword;
import model.Details;
import model.NotificationMessage;
import model.Response;
import model.User;
import model.UserProfileInfo;
import model.UserProfilePassword;

@Controller
public class HomeController  {

	@Autowired
	ServletContext context;
	
	LoginValidation loginValidation = new LoginValidation();

	
	@RequestMapping(value = "/")
	public String test(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String  userName = enames.nextElement();
				model.addAttribute("userName",userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject != null){
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "home";
				}
				else{
					session.invalidate();
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/login")
	public String login(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if(session == null)
			return "login";
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String  userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject != null){
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "home";
				}
				else{
					session.invalidate();
					return "login";
				}
			}
		}
//		String userName = request.getParameter("username");
//		String password = request.getParameter("password");
		String userName = "bitrace";
		String password = "bitrace123";
		if (userName == null)
			return "login";
		
		boolean result = loginValidation.checkUserCredential(userName, password);
		if (result) {
			model.addAttribute("userName", userName);
			User userObject = loginValidation.getUserObject(userName);
			if(userObject != null){
				model.addAttribute("userObject",userObject.getUserType().getName());
				session.setAttribute(userName, userName);
				return "home";
			}
			else{
				session.invalidate();
				return "login";
			}
		} else {
			model.addAttribute("result", " Invalid User Name or Password");
			return "login";
		}
	}

	@RequestMapping(value = "/login1")
	  public @ResponseBody String login1(Model model, HttpServletRequest request) {
	    String userName = request.getParameter("username");
	    String password = request.getParameter("password");
	    System.out.println("userName:::::"+userName+" password::::"+password);
	    LoginValidation loginValidation = new LoginValidation();
	    boolean status =  loginValidation.checkUserCredential(userName, password);
	    if(status){
	    	User userObject = loginValidation.getUserObject(userName);
	    	String userType = userObject.getUserType().getName();
	    	return status+","+userType;
	    }
	    return "false"+","+"none";
	  }

	@RequestMapping(value = "/login-new", method = RequestMethod.POST)
	@ResponseBody
	public String Login (Model model, HttpServletRequest request,@RequestBody String body){
//        model.addAttribute("isAuthenticated",true);
//		HttpSession session = request.getSession(false);
//		session.setAttribute("isAuthenticated",true);
		String userName = "bitrace";
		String password = "bitrace123";
		LoginValidation loginValidation = new LoginValidation();
		boolean status =  loginValidation.checkUserCredential(userName, password);
		System.out.println("login status:::" + status);
		if(status){
			User userObject = loginValidation.getUserObject(userName);
			String userType = userObject.getUserType().getName();
			return status+","+userType;
		}
		return "false";
//		return "false"+","+"none";
//		return "success";
	}
	
	@RequestMapping(value = "/forgetPassword")
	public String forgetPassword(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		return "forgetPassword";
	}
	
	@RequestMapping(value = "/generateotp", method = RequestMethod.GET)
	public @ResponseBody boolean generateotp(@RequestParam String userName, HttpServletResponse response) {
		setResonseForCache(response);
		response.addHeader("Access-Control-Allow-Origin", "*");
		UserImpl userImpl = new UserImpl();
		String otp = userImpl.generateOTP(userName);
		if (otp != null) {
			context.setAttribute(userName + "_otp", otp);
			return true;
		}
		return false;
	}

	@RequestMapping(value = "/changepassword", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody boolean changePassword(@RequestBody ChangePassword changepassword,
			HttpServletResponse response) {
		setResonseForCache(response);
		response.addHeader("Access-Control-Allow-Origin", "*");
		response.addHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
		UserImpl userImpl = new UserImpl();
		return userImpl.changePassword(changepassword, context);
	}


	@RequestMapping(value = "/logout")
	public String logout(HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null)
			session.invalidate();
		return "login";
	}

	@RequestMapping(value = "/menu")
	public String menu(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject != null){
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "menu";
				}
				else{
					session.invalidate();
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/group")
	public String group(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "group";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/subgroup")
	public String subgroup(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "subgroup";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/employee")
	public String employee(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "employee";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/vehicle")
	public String vehicle(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "vehicle";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/action")
	public String action(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "action";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/device")
	public String device(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "device";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/vehiclemapping")
	public String vehiclemapping(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "vehiclemapping";
				}
			}
		}
		return "login";
	}

	@RequestMapping(value = "/uservehicles")
	public String userVehicleMapping(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "uservehiclemapping";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/employeemapping")
	public String employeemapping(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "employeemapping";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/groupmapping")
	public String groupmapping(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "groupmapping";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/actionmapping")
	public String actionmapping(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "actionmapping";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/addSosNumber")
	public String addSosNumber(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "addSosNumber";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/fuseEngine")
	public String fuseEngine(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String	userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "fuseEngine";
				}
			}
		}
		return "login";
	}

	@RequestMapping(value = "/registration")
	public String registration(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "userRegistration";
				}
			}
		}
		return "login";
	}

	@RequestMapping(value = "/home")
	public String dashboard(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "home";
				}
			}
		}
		return "login";
	}

	@RequestMapping(value = "/trace")
	public String trace(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "trackHistory";
				}
			}
		}
		return "login";
	}

	@RequestMapping(value = "/boundary")
	public String boundary(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "boundary";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/getTrackDetails1")
	public @ResponseBody List<Details> getTrackDetails1(HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackList1();
	}
	
	@RequestMapping(value = "/getTrackList1LatLong")
	public @ResponseBody List<Details> getTrackList1LatLong(HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackList1LatLong();
	}
	
	@RequestMapping(value = "/getTrackDetails1Details")
	public @ResponseBody Map<Object, Object[]> getTrackDetails1Details(HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackList1Details();
	}
	
	@RequestMapping(value = "/getVehicleDetailsForReport")
	public @ResponseBody Map<Object, Object[]> getVehicleDetailsForReport(HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getVehicleDetailsForReport();
	}

	@RequestMapping(value = "/getTrackDetailsForVehicle1")
	public @ResponseBody List<Details> getTrackDetailsForVehicle1(@RequestParam int vehicleId,HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackListForVehicle1(vehicleId);
	}
	
	@RequestMapping(value = "/getTrackList1LatLongVeh")
	public @ResponseBody List<Details> getTrackList1LatLongVeh(@RequestParam int deviceId,HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackList1LatLongVeh(deviceId);
	}
	
	@RequestMapping(value = "/getTrackListLiveTracking")
	public @ResponseBody List<Details> getTrackListLiveTracking(@RequestParam int deviceId,
								@RequestParam String timeStamp,HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackListLiveTracking(deviceId,timeStamp);
	}
	
	@RequestMapping(value = "/getTrackList1DetailsVeh")
	public @ResponseBody Object[] getTrackList1DetailsVeh(@RequestParam int vehicleId,HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTrackList1DetailsVeh(vehicleId);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}

	@RequestMapping(value = "/getTraceDetailsForVehicle")
	public @ResponseBody List<List<Details>> getTraceDetailsForVehicle(@RequestParam int vehicleId,@RequestParam String fromDate,
			@RequestParam String toDate,HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getTraceListForVehicle(vehicleId,fromDate, toDate);
	}
	
	@RequestMapping(value = "/insertBoundaryDetails", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertBoundaryDetails(@RequestBody Boundary boundary,HttpServletResponse response) {
		setResonseForCache(response);
		BoundaryImpl boundaryImpl = new BoundaryImpl();
		return boundaryImpl.setBoundaryForVehicle(boundary);
	}
	
	@RequestMapping(value = "/boundaryForSubGroup", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response boundaryForSubGroup(@RequestBody Boundary boundary,HttpServletResponse response) {
		setResonseForCache(response);
		BoundaryImpl boundaryImpl = new BoundaryImpl();
		return boundaryImpl.setBoundaryForSubGroup(boundary);
	}
 
	@RequestMapping(value = "/getBoundaryForVehicle")
	public @ResponseBody Boundary getBoundaryForVehicle(@RequestParam int vehicleId,HttpServletResponse response) {
		setResonseForCache(response);
		BoundaryImpl boundaryImpl = new BoundaryImpl();
		return boundaryImpl.getBoundaryDetailsForVehicle(vehicleId);
	}
	
	@RequestMapping(value = "/doExportData")
	public void doExport(String fromDate,String toDate,HttpServletResponse response) throws IOException{
		setResonseForCache(response);
		response.setContentType("application/vnd.ms-excel");
		response.setHeader("Content-Disposition", "attachment; filename=PigeonReportData.xlsx");
		ExportData exportData = new ExportData();
		exportData.readDataFromDataBase(fromDate,toDate,response);
		
	}
	
	@RequestMapping(value = "/getNotificationMessage")
	public @ResponseBody NotificationMessage  getNotificationMessage(HttpServletResponse response) {
		setResonseForCache(response);
		NotificationImpl notification = new NotificationImpl();
		return notification.getNotificationMessage();
	}
	
	@RequestMapping(value = "/profile")
	public String profile(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				model.addAttribute("userObject",userObject);
				return "profile";
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/profileUpdate", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response profileUpdate(@RequestBody UserProfileInfo userProfileInfo,HttpServletResponse response) {
		setResonseForCache(response);
		ProfileImpl profileImpl = new ProfileImpl();
		return profileImpl.updateProfileInfo(userProfileInfo);
	}
	
	@RequestMapping(value = "/profilePasswordUpdate", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response profilePasswordUpdate(@RequestBody UserProfilePassword userProfilePassword,HttpServletResponse response) {
		setResonseForCache(response);
		ProfileImpl profileImpl = new ProfileImpl();
		return profileImpl.updateProfilePassword(userProfilePassword);
	}
	
	@RequestMapping(value = "/uploadFile", method = RequestMethod.POST)
	public String uploadFileHandler(@RequestParam("userName") String userName,
			@RequestParam("file") MultipartFile file,Model model , HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		if (!file.isEmpty()) {
			try {
				byte[] bytes = file.getBytes();
				String rootPath = System.getProperty("catalina.home");
				File dir = new File(rootPath + File.separator + "tmpFiles");
				if (!dir.exists())
					dir.mkdirs();
				String fileName = userName+file.getOriginalFilename().substring(file.getOriginalFilename().indexOf("."), file.getOriginalFilename().length());
				File serverFile = new File(dir.getAbsolutePath()
						+ File.separator + fileName);
				BufferedOutputStream stream = new BufferedOutputStream(
						new FileOutputStream(serverFile));
				stream.write(bytes);
				stream.close();
				ProfileImpl profileImpl = new ProfileImpl();
				profileImpl.updateProfilePicture(fileName, userName);
				HttpSession session = request.getSession(false);
				if (session != null) {
					Enumeration<String> enames = session.getAttributeNames();
					if (enames.hasMoreElements()) {
						String userName1 = enames.nextElement();
						model.addAttribute("userName", userName1);
						User userObject = loginValidation.getUserObject(userName1);
						model.addAttribute("userObject",userObject);
					}
				}
				return "profile";
			} catch (Exception e) {
				 e.printStackTrace();
				return "profile";
			}
		} else {
			return "profile";
		}
	}
	
	@RequestMapping(value = "/track")
	public String track1(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "track1";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/consolidated")
	public String consolidated(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "consolidated";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/groupdashboard")
	public String groupdashboard(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "groupdashboard";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/getAlarmCount")
	public @ResponseBody AlarmCounts getAlarmCount(HttpServletResponse response) {
		setResonseForCache(response);
		DetailsImpl detailsImpl = new DetailsImpl();
		return detailsImpl.getAlarmCount();
	}
	
	@RequestMapping(value = "/trackHistory")
	public String trace1(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "trackHistory";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/track1")
	public String track2(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		HttpSession session = request.getSession(false);
		if (session != null) {
			Enumeration<String> enames = session.getAttributeNames();
			if (enames.hasMoreElements()) {
				String userName = enames.nextElement();
				model.addAttribute("userName", userName);
				User userObject = loginValidation.getUserObject(userName);
				if(userObject == null){
					session.invalidate();
				}
				else{
					model.addAttribute("userObject",userObject.getUserType().getName());
					return "track1";
				}
			}
		}
		return "login";
	}
	
	@RequestMapping(value = "/showVehicle")
	public String show(Model model, HttpServletRequest request,HttpServletResponse response) {
		setResonseForCache(response);
		model.addAttribute("userName", "Guest");
		model.addAttribute("userObject","User");
		return "track1";
	}
	
}
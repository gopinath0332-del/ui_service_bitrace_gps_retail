package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.UserImpl;
import model.Response;
import model.User;
import model.UserType;

@Controller
public class UserRegistrationController {
	
	
	@RequestMapping(value = "/getUserlist")
	public @ResponseBody List<User> getUserlist(HttpServletResponse response) {
		setResonseForCache(response);
		UserImpl userImpl = new UserImpl();
		List<User> userList = userImpl.getUserList();
		return userList;
	}
	
	@RequestMapping(value = "/getUserTypelist")
	public @ResponseBody List<UserType> getUserTypelist(HttpServletResponse response) {
		setResonseForCache(response);
		UserImpl userRegImpl = new UserImpl();
		List<UserType> userTypeList = userRegImpl.getUserTypeList();
		return userTypeList;
	}
	
	
	@RequestMapping(value = "/insertUser",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertUser(@RequestBody User User,HttpServletResponse response){
		setResonseForCache(response);
		UserImpl actionImpl = new UserImpl();
		return actionImpl.saveUser(User);
		
	}
	
	
	@RequestMapping(value = "/updateUser", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody User User,HttpServletResponse response) {
		setResonseForCache(response);
		UserImpl actionImpl = new UserImpl();
		return actionImpl.updateUser(User);
	}
	
	@RequestMapping(value = "/deleteUser", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteUser(@RequestBody User User,HttpServletResponse response) {
		setResonseForCache(response);
		UserImpl userImpl = new UserImpl();
		return userImpl.updateDeleteFlag(User);
	}

	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
}

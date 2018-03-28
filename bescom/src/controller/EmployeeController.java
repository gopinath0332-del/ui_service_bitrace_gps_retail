package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.EmployeeImpl;
import model.Employee;
import model.Response;

@Controller
public class EmployeeController {

	@RequestMapping(value = "/insertEmployee",method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertEmployee (@RequestBody Employee employee,HttpServletResponse response){	
		setResonseForCache(response);
		EmployeeImpl empImpl = new EmployeeImpl();
		return empImpl.saveEmployee(employee);
	}
	
	@RequestMapping(value = "/getEmployeeList")
	public @ResponseBody List<Employee> getEmployeeList(HttpServletResponse response) {
		setResonseForCache(response);
		EmployeeImpl employeeImpl = new EmployeeImpl();
		List<Employee> employeeList = employeeImpl.getEmployeeList();
		return employeeList;
	}
	
	@RequestMapping(value = "/updateEmployee", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody Employee employee,HttpServletResponse response) {
		setResonseForCache(response);
		EmployeeImpl employeeImpl = new EmployeeImpl();
		return employeeImpl.updateEmployee(employee);
	}
	
	@RequestMapping(value = "/deleteEmployee", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody Employee employee,HttpServletResponse response) {
		setResonseForCache(response);
		EmployeeImpl employeeImpl = new EmployeeImpl();
		return employeeImpl.updateDeleteFlag(employee);
	}

	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
}
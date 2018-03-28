package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.GroupReportImpl;

@Controller
public class GroupReportController {

	@RequestMapping(value = "/getGroupData")
	public @ResponseBody List<Object[]> getGroupData(@RequestParam int subGroupId,
														HttpServletResponse response) {
		setResonseForCache(response);
		GroupReportImpl groupReportImpl = new GroupReportImpl();
		return groupReportImpl.getGroupData(subGroupId);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
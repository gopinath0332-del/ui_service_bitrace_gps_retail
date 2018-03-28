package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.ConsolidatedReportImpl;

@Controller
public class ConsolidatedReportControllerr {

	@RequestMapping(value = "/getMovingData")
	public @ResponseBody List<Object[]> getMovingData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.getMovingData(subGroupId,startDate,endDate);
	}
	
	@RequestMapping(value = "/idleData")
	public @ResponseBody List<Object[]> idleData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.idleData(subGroupId,startDate,endDate);
	}
	
	@RequestMapping(value = "/stopData")
	public @ResponseBody List<Object[]> stopData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.stopData(subGroupId,startDate,endDate);
	}
	
	@RequestMapping(value = "/overSpeedData")
	public @ResponseBody List<Object[]> overSpeedData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.overSpeedData(subGroupId,startDate,endDate);
	}
	
	@RequestMapping(value = "/boundaryData")
	public @ResponseBody List<Object[]> boundaryData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.boundaryData(subGroupId,startDate,endDate);
	}
	
	@RequestMapping(value = "/sosData")
	public @ResponseBody List<Object[]> sosData(@RequestParam int subGroupId,
			@RequestParam String startDate,@RequestParam String endDate,HttpServletResponse response) {
		setResonseForCache(response);
		ConsolidatedReportImpl ConsolidatedReportImpl = new ConsolidatedReportImpl();
		return ConsolidatedReportImpl.sosData(subGroupId,startDate,endDate);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
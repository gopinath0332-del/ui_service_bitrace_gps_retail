package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.DeviceMappingImpl;
import model.DeviceMapping;
import model.Response;

@Controller
public class DeviceMappingController {
	
	@RequestMapping(value = "/insertDeviceMapping",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertDevice(@RequestBody DeviceMapping deviceMapping,HttpServletResponse response){
		setResonseForCache(response);
		DeviceMappingImpl mappingImpl = new DeviceMappingImpl();
		return mappingImpl.saveDeviceMapping(deviceMapping);
	}
	
	@RequestMapping(value = "/getDeviceMappingList")
	public @ResponseBody List<DeviceMapping> getDeviceMappingList(HttpServletResponse response) {
		setResonseForCache(response);
		DeviceMappingImpl mappingImpl = new DeviceMappingImpl();
		List<DeviceMapping> deviceMappingList = mappingImpl.getMappingList();
		return deviceMappingList;
	}
	
	@RequestMapping(value = "/getDeviceMappingForDeviceId")
	public @ResponseBody DeviceMapping getDeviceMappingForDeviceId(@RequestParam int deviceId,HttpServletResponse response) {
		setResonseForCache(response);
		DeviceMappingImpl mappingImpl = new DeviceMappingImpl();
		DeviceMapping deviceMapping = mappingImpl.getDeviceMapping(deviceId);
		return deviceMapping;
	}
	
	@RequestMapping(value = "/updateDeviceMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody DeviceMapping deviceMapping,HttpServletResponse response) {
		setResonseForCache(response);
		DeviceMappingImpl mappingImpl = new DeviceMappingImpl();
		return mappingImpl.updateDeviceMapping(deviceMapping);
	}
	
	@RequestMapping(value = "/deleteDeviceMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody DeviceMapping deviceMapping,HttpServletResponse response) {
		setResonseForCache(response);
		DeviceMappingImpl mappingImpl = new DeviceMappingImpl();
		return mappingImpl.updateDeleteFlag(deviceMapping);
	}

	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}

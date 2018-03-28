package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.DeviceImpl;
import model.Device;
import model.DeviceModel;
import model.Response;

@Controller
public class DeviceController {

	@RequestMapping(value = "/insertDevice",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertDevice(@RequestBody Device device,HttpServletResponse response){
		setResonseForCache(response);
		DeviceImpl deviceImpl = new DeviceImpl();
		DeviceModel deviceModel = new DeviceModel();
		deviceModel.setId(1);
		device.setDeviceModel(deviceModel);
		return deviceImpl.saveDevice(device);
	}
	
	@RequestMapping(value = "/getDeviceList")
	public @ResponseBody List<Device> getDeviceList(HttpServletResponse response) {
		setResonseForCache(response);
		DeviceImpl deviceImpl = new DeviceImpl();
		List<Device> deviceList = deviceImpl.getDeviceList();
		return deviceList;
	}
	
	@RequestMapping(value = "/updateDevice", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody Device device,HttpServletResponse response) {
		setResonseForCache(response);
		DeviceImpl deviceImpl = new DeviceImpl();
		device.getDeviceModel().setId(1);
		return deviceImpl.updateEmployee(device);
	}
	
	@RequestMapping(value = "/deleteDevice", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody Device device,HttpServletResponse response) {
		setResonseForCache(response);
		DeviceImpl deviceImpl = new DeviceImpl();
		return deviceImpl.updateDeleteFlag(device);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
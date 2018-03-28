package impl;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;

import eu.bitm.NominatimReverseGeocoding.Address;
import eu.bitm.NominatimReverseGeocoding.NominatimReverseGeocodingJAPI;
import model.DeviceMapping;
import model.VehicleMapping;
import utils.HibernateUtil;

public class ExportData extends DBImpl {

	@SuppressWarnings("unchecked")
	public void readDataFromDataBase(String fromDate, String toDate,HttpServletResponse response) throws IOException {
		String sql = "select device_id,name_of_maker, latitude, longtitude, speed, gps_status, "
				+ "veh_status, created_at,hour(created_at) as clm_hour from details as p1 where "
				+ "date( created_at ) >= '" + fromDate + "' AND date( created_at ) <= '" + toDate
				+ "' order by device_id";
		logger.info("sql query is " + sql);
		Session session = null;
		Transaction transaction = null;
		List<Object[]> result = new ArrayList<Object[]>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		
			writeDataToExcel(result,response);
			logger.info( "File Exported successfully");
	
	}

	private void writeDataToExcel(List<Object[]> result,HttpServletResponse response) throws IOException {
		
		XSSFWorkbook workbook = new XSSFWorkbook();
		XSSFSheet spreadsheet = workbook.createSheet("employe db");
		XSSFRow row = spreadsheet.createRow(1);
		XSSFCell cell;
		
		String[] fieldName = { "Date","Time","Device Id", "Vehicle Number", "Employee","Address",};
		if (!result.isEmpty()){
			
			for (int index = 0; index < fieldName.length; index++) {
				 XSSFCellStyle style1 = workbook.createCellStyle();
				  cell = row.createCell(index);
				  cell.setCellValue(fieldName[index]);
				  style1.setAlignment(XSSFCellStyle.ALIGN_CENTER);
				  cell.setCellStyle(style1);
			}
			
			int i = 2;
			int tempHour = Integer.parseInt(result.get(0)[8].toString());
			boolean firstRecord = true;
			for (Object[] details : result) {
				
				if((tempHour != Integer.parseInt(details[8].toString())) || firstRecord){
					logger.info("entereed inside loop ");
					firstRecord = false;
					//XSSFCellStyle style = workbook.createCellStyle();
					
					CellStyle style = workbook.createCellStyle();
					row = spreadsheet.createRow(i);
					String dateTime = details[7].toString();
					logger.info("Date and Time is "+dateTime);
					String[] splitDateTime = dateTime.split(" ");
					
					String date = splitDateTime[0];
					logger.info("Date is "+date);
					String time = splitDateTime[1];
					logger.info("Time is "+time);
					
					cell = row.createCell(0);
					cell.setCellValue(date);
					
					cell = row.createCell(1);
					cell.setCellValue(time);
					
					cell = row.createCell(2);
					DeviceMappingImpl deviceMapping = new DeviceMappingImpl();
					int deviceId = Integer.parseInt(details[0].toString());
					DeviceMapping deviceMapping1 = deviceMapping.getDeviceMapping(deviceId);
					cell.setCellValue(deviceMapping1.getDevice().getDeviceType());
					centerAlign(cell,style,spreadsheet);
					
					cell = row.createCell(3);
					cell.setCellValue(deviceMapping1.getVehicle().getVehicleNumber());
					centerAlign(cell,style,spreadsheet);
					
					cell = row.createCell(4);
					VehicleMappingImpl vehicleMappingImpl = new VehicleMappingImpl();
					VehicleMapping vehicleMapping = vehicleMappingImpl.getVehicleMapping(deviceMapping1.getVehicle().getId());
					cell.setCellValue(vehicleMapping.getEmployee().getEmployeeName());
					centerAlign(cell,style,spreadsheet);
					
					
					centerAlign(cell,style,spreadsheet);
					String address = getAddressForLatLang(details[2].toString(), details[3].toString());
					
					cell = row.createCell(5);
					cell.setCellValue(address);
					centerAlign(cell,style,spreadsheet);
					
					i++;
					tempHour = Integer.parseInt(details[8].toString());
				}
			}
		}else{
			cell = row.createCell(5);
			cell.setCellValue("Data not available for selected date");
		}
		workbook.write(response.getOutputStream());
        response.getOutputStream();
		logger.info("PigeonReportData.xlsx written successfully");
	}

     private void centerAlign(XSSFCell cell,CellStyle style,XSSFSheet spreadsheet){
		spreadsheet.setColumnWidth(0, 2500); 
		style.setWrapText(true);
		style.setAlignment(XSSFCellStyle.ALIGN_CENTER);
		style.setAlignment(XSSFCellStyle.ALIGN_JUSTIFY);
		cell.setCellStyle(style);
		
	}
	private String getAddressForLatLang(String lat, String lang) {
		NominatimReverseGeocodingJAPI nominatim1 = new NominatimReverseGeocodingJAPI(18); 
		double d1 = Double.parseDouble(lat);
		double d2 = Double.parseDouble(lang);
		Address address = nominatim1.getAdress(d1, d2);
		String add = address.getDisplayName();
		return add;
	}
	
}
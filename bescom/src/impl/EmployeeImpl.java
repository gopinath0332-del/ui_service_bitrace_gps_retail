package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Group;
import model.Employee;
import model.Response;
import model.VehicleMapping;
import utils.HibernateUtil;

public class EmployeeImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Employee> getEmployeeList() {
		Object employeeListObj = query("from Employee where deleted=0");
		if (employeeListObj != null) {
			return (List<Employee>) employeeListObj;
		}
		return null;
	}

	public Response saveEmployee(Employee employee) {
		Response response = new Response();
		if (!employee.getEmployeeCode().equalsIgnoreCase("")) {
			if (!checkAlreadyExists(response, "employeeCode", employee.getEmployeeCode(), "Employee Code")) {
				return response;
			}
		}
		if (!employee.getLicenseId().equalsIgnoreCase("")) {
			if (!checkAlreadyExists(response, "licenseId", employee.getLicenseId(), "Driving License Number")) {
				return response;
			}
		}
		if (saveDetails(employee))
			response.setResult("Employee created successfully");
		else
			response.setResult("Failed to create Employee");
		return response;
	}

	private boolean saveDetails(Employee employee) {
		Date date = new Date();
		employee.setDate(sdf.format(date));
		save(employee);
		return true;
	}

	private boolean updateDetails(Employee employee) {
		Date date = new Date();
		employee.setDate(sdf.format(date));
		update(employee);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {
		Object groupListObj = query("from Employee where deleted=0 and " + column + "='" + value + "'");
		if (groupListObj != null) {
			List<Employee> employeeList = (List<Employee>) groupListObj;
			if (!employeeList.isEmpty() || employeeList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateEmployee(Employee employee) {
		Response response = new Response();
		if (!employee.getEmployeeCode().equalsIgnoreCase("")) {
			if (!checkAlreadyExistsForUpdate(response, "employeeCode", employee.getEmployeeCode(), employee.getId(),
					"Employee Code"))
				return response;
		}
		if (!employee.getLicenseId().equalsIgnoreCase("")) {
			if (!checkAlreadyExistsForUpdate(response, "licenseId", employee.getLicenseId(), employee.getId(),
					"Driving License Number"))
				return response;
		}
		if (updateDetails(employee))
			response.setResult("Employee Details updated successfully");
		else
			response.setResult("Failed to update Employee Details");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object employeeListObj = query(
				"from Employee where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (employeeListObj != null) {
			List<Group> employeeList = (List<Group>) employeeListObj;
			if (!employeeList.isEmpty() || employeeList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(Employee employee) {
		Response response = new Response();
		VehicleMappingImpl vehicleMappingImpl = new VehicleMappingImpl();
		VehicleMapping vehicleMapping = vehicleMappingImpl.getVehicleMappingForEmployeeId(employee.getId());
		if(vehicleMapping != null){
			vehicleMappingImpl.updateDeleteFlag(vehicleMapping);
		}
		if (deleteEmployee(employee.getId()))
			response.setResult("Employee deleted successfully");
		else
			response.setResult("Failed to delete Employee");
		return response;
	}

	private boolean deleteEmployee(int employeeId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update Employee set deleted=1 where id=" + employeeId);
			query.executeUpdate();
			status = true;
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return status;
	}
}
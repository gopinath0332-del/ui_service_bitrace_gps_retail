package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import javax.servlet.ServletContext;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.ChangePassword;
import model.Response;
import model.User;
import model.UserType;
import model.Vehicle;
import utils.HibernateUtil;
import utils.MD5Algorithm;

public class UserImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	static final String AB = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

	public String generateOTP(String userName) {
		Object userObj = findByName(userName);
		if (userObj != null) {
			User user = (User) userObj;
			String otp = randomString(4);
			if (user.getMobile() != null) {
				String message = "Your Verification code for pigeon is " + otp;
				logger.info("OTP is: " + otp);
				BulkMessageServiceImpl bmsl = new BulkMessageServiceImpl();
				SendMail sendMail = new SendMail();
				try {
					sendMail.sendNotification(message, "pigeon OTP", user.getEmail());
				} catch (Exception e) {
					logger.error("Error while sending otp in Email : ", e);
				}
				Set<String> mobileNumbers = new HashSet<String>();
				mobileNumbers.add(user.getMobile());
				try {
					bmsl.sendMessage(mobileNumbers, message);
				} catch (Exception e) {
					logger.error("Error while sending otp : ", e);
				}
				return otp;
			}
		}
		return null;
	}

	public boolean changePassword(ChangePassword changePassword, ServletContext context) {
		try {
			String otp = (String) context.getAttribute(changePassword.getUserName() + "_otp");
			logger.info("servlet context otp is "+otp);
			logger.info("change password object is "+changePassword.getOtp());
			if (otp.equals(changePassword.getOtp())) {
				User user = (User) findByName(changePassword.getUserName());
				user.setPassword(MD5Algorithm.cryptWithMD5(changePassword.getPassword()));
				updatePassword(user);
				context.removeAttribute(changePassword.getUserName() + "_otp");
				return true;
			}
		} catch (Exception e) {
			logger.error("Error while change password : ", e);
		}
		return false;
	}

	public boolean updatePassword(User user) {
		if (update(user))
			return true;
		return false;
	}

	public boolean changePassword(String userName, String password, String otp, ServletContext context) {
		ChangePassword changePassword = new ChangePassword();
		changePassword.setUserName(userName);
		changePassword.setPassword(password);
		changePassword.setOtp(otp);
		return changePassword(changePassword, context);

	}

	private String randomString(int len) {
		Random rnd = new Random();
		StringBuilder sb = new StringBuilder(len);
		for (int i = 0; i < len; i++)
			sb.append(AB.charAt(rnd.nextInt(AB.length())));
		return sb.toString();
	}

	public Object findByName(String userName) {
		return unique("from User where userName='" + userName + "' and deleted=0");
	}
	
	@SuppressWarnings("unchecked")
	public List<User> getUserList() {
		Object userListObj = query("from User where deleted=0");
		if (userListObj != null) {
			return (List<User>) userListObj;
		}
		return null;
	}

	public Response saveUser(User user) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "userName", user.getUserName(), "User name"))
			return response;
		if (!checkAlreadyExists(response, "mobile", user.getMobile(), "mobile number"))
			return response;
		if (!checkAlreadyExists(response, "email", user.getEmail(), "Email"))
			return response;
		user.setPassword(MD5Algorithm.cryptWithMD5(user.getPassword()));
		if (saveDetails(user))
			response.setResult("User created successfully");
		else
			response.setResult("Failed to create User");
		return response;
	}
	
	public Response updateUser(User user) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "userName", user.getUserName(), user.getId(), "User Name"))
			return response;
		if (!checkAlreadyExistsForUpdate(response, "mobile", user.getMobile(), user.getId(), "Mobile Number"))
			return response;
		if (!checkAlreadyExistsForUpdate(response, "email", user.getEmail(), user.getId(), "EmailId"))
			return response;
		if (updateDetails(user))
			response.setResult("User Details updated successfully");
		else
			response.setResult("Failed to update User Details");
		return response;
	}
	
	private boolean updateDetails(User user) {
		Date date = new Date();
		user.setDate(sdf.format(date));
		update(user);
		return true;
	}
	
	public Response updateDeleteFlag(User user) {
		Response response = new Response();
		if (deleteAction(user.getId()))
			response.setResult("User deleted successfully");
		else
			response.setResult("Failed to delete User");
		return response;
	}

	private boolean deleteAction(int userId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update User set deleted=1 where id=" + userId);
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
	
	
	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object actionListObj = query("from User where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (actionListObj != null) {
			List<Vehicle> actionList = (List<Vehicle>) actionListObj;
			if (!actionList.isEmpty() || actionList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	private boolean saveDetails(User user) {
		Date date = new Date();
		user.setDate(sdf.format(date));
		save(user);
		return true;
	}
	
	@SuppressWarnings("unchecked")
	public List<UserType> getUserTypeList() {
		Object userTypeListObj = query("from UserType where deleted=0");
		if (userTypeListObj != null) {
			return (List<UserType>) userTypeListObj;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {
		Object userListObj = query("from User where deleted=0 and " + column + "='" + value + "'");
		if (userListObj != null) {
			List<User> userList = (List<User>) userListObj;
			if (!userList.isEmpty() || userList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

}

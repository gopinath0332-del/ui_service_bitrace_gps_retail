package model;

public class StatusChanged {
	
	private boolean boundary;
	private boolean speed;
	private int boundaryStatus;
	private int boundaryIntervalStatus;
	private int speedInterval;
	
	public boolean isBoundary() {
		return boundary;
	}
	public void setBoundary(boolean boundary) {
		this.boundary = boundary;
	}
	public boolean isSpeed() {
		return speed;
	}
	public void setSpeed(boolean speed) {
		this.speed = speed;
	}
	public int getBoundaryStatus() {
		return boundaryStatus;
	}
	public void setBoundaryStatus(int boundaryStatus) {
		this.boundaryStatus = boundaryStatus;
	}
	public int getBoundaryIntervalStatus() {
		return boundaryIntervalStatus;
	}
	public void setBoundaryIntervalStatus(int boundaryIntervalStatus) {
		this.boundaryIntervalStatus = boundaryIntervalStatus;
	}
	public int getSpeedInterval() {
		return speedInterval;
	}
	public void setSpeedInterval(int speedInterval) {
		this.speedInterval = speedInterval;
	}
	
}
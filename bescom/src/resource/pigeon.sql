CREATE DATABASE  IF NOT EXISTS `pigeonadv` /*!40100 DEFAULT CHARACTER SET latin1 */;
USE `pigeonadv`;
-- MySQL dump 10.13  Distrib 5.7.19, for Linux (x86_64)
--
-- Host: localhost    Database: pigeonadv
-- ------------------------------------------------------
-- Server version	5.7.19-0ubuntu0.16.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `action`
--

DROP TABLE IF EXISTS `action`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action` (
  `action_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(45) DEFAULT NULL,
  `mobile` varchar(45) DEFAULT NULL,
  `email_id` varchar(45) DEFAULT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`action_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action`
--

LOCK TABLES `action` WRITE;
/*!40000 ALTER TABLE `action` DISABLE KEYS */;
/*!40000 ALTER TABLE `action` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `action_map`
--

DROP TABLE IF EXISTS `action_map`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_map` (
  `action_map_id` int(11) NOT NULL AUTO_INCREMENT,
  `group_id` int(11) NOT NULL,
  `deleted` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`action_map_id`),
  KEY `fk_action_map_4_idx` (`group_id`),
  CONSTRAINT `fk_action_map_4` FOREIGN KEY (`group_id`) REFERENCES `group1` (`group_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_map`
--

LOCK TABLES `action_map` WRITE;
/*!40000 ALTER TABLE `action_map` DISABLE KEYS */;
/*!40000 ALTER TABLE `action_map` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `action_map_action`
--

DROP TABLE IF EXISTS `action_map_action`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_map_action` (
  `id` int(11) NOT NULL,
  `action_map_id` int(11) NOT NULL,
  `action_id` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_map_action`
--

LOCK TABLES `action_map_action` WRITE;
/*!40000 ALTER TABLE `action_map_action` DISABLE KEYS */;
/*!40000 ALTER TABLE `action_map_action` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `action_map_alert`
--

DROP TABLE IF EXISTS `action_map_alert`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_map_alert` (
  `id` int(11) NOT NULL,
  `action_map_id` int(11) NOT NULL,
  `alert_id` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_map_alert`
--

LOCK TABLES `action_map_alert` WRITE;
/*!40000 ALTER TABLE `action_map_alert` DISABLE KEYS */;
/*!40000 ALTER TABLE `action_map_alert` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `action_map_alert_type`
--

DROP TABLE IF EXISTS `action_map_alert_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_map_alert_type` (
  `id` int(11) NOT NULL,
  `action_map_id` int(11) NOT NULL,
  `alert_id` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_map_alert_type`
--

LOCK TABLES `action_map_alert_type` WRITE;
/*!40000 ALTER TABLE `action_map_alert_type` DISABLE KEYS */;
/*!40000 ALTER TABLE `action_map_alert_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `action_map_vehicle`
--

DROP TABLE IF EXISTS `action_map_vehicle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `action_map_vehicle` (
  `id` int(11) NOT NULL,
  `action_map_id` int(11) NOT NULL,
  `vehi_id` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `action_map_vehicle`
--

LOCK TABLES `action_map_vehicle` WRITE;
/*!40000 ALTER TABLE `action_map_vehicle` DISABLE KEYS */;
/*!40000 ALTER TABLE `action_map_vehicle` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alert`
--

DROP TABLE IF EXISTS `alert`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `alert` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `action_type` varchar(45) NOT NULL,
  `alert_txt` varchar(45) NOT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` tinyint(1) DEFAULT NULL,
  `value` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alert`
--

LOCK TABLES `alert` WRITE;
/*!40000 ALTER TABLE `alert` DISABLE KEYS */;
INSERT INTO `alert` VALUES (1,'speed','Exceeded Speed Limit at','2017-06-01 18:16:37',0,'50'),(2,'Fuel level','your fuel is low','2017-06-01 18:16:37',1,''),(3,'boundry limit','your vehicle reached the boundary limit','2017-06-01 18:16:37',1,''),(4,'BatteryStatus',' Running in Inbuild Battery at','2017-06-01 18:16:35',1,'FFF7BBFF'),(5,'Accon','Acc is ON at','2017-06-01 18:16:35',0,'01'),(6,'Accoff',' ACC is OFF at','2017-06-01 18:16:33',0,'00'),(7,'gpsStatus','GPS Lost Signal at','2017-06-01 18:16:31',0,'7f'),(8,'geofence','vehicle is out of boundary ','2017-06-01 18:16:31',1,''),(9,'temperature','your temperature is ','2017-06-01 18:16:31',1,'25'),(10,'sosSwitch','SoS switch is pressed','2017-06-01 18:16:31',0,'100');
/*!40000 ALTER TABLE `alert` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alert_type`
--

DROP TABLE IF EXISTS `alert_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `alert_type` (
  `id` int(11) NOT NULL,
  `name` varchar(45) DEFAULT NULL,
  `deleted` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alert_type`
--

LOCK TABLES `alert_type` WRITE;
/*!40000 ALTER TABLE `alert_type` DISABLE KEYS */;
INSERT INTO `alert_type` VALUES (1,'SMS',0),(2,'EMAIL',0);
/*!40000 ALTER TABLE `alert_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `boundary`
--

DROP TABLE IF EXISTS `boundary`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `boundary` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `vehicle_code` varchar(45) NOT NULL,
  `latitude` varchar(45) NOT NULL,
  `longitude` varchar(45) NOT NULL,
  `boundary_line` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `boundary`
--

LOCK TABLES `boundary` WRITE;
/*!40000 ALTER TABLE `boundary` DISABLE KEYS */;
/*!40000 ALTER TABLE `boundary` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `configuration`
--

DROP TABLE IF EXISTS `configuration`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `configuration` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `Name` varchar(45) NOT NULL,
  `Value` varchar(45) NOT NULL,
  `deleted` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `configuration`
--

LOCK TABLES `configuration` WRITE;
/*!40000 ALTER TABLE `configuration` DISABLE KEYS */;
INSERT INTO `configuration` VALUES (1,'SMS','15',0),(2,'Email','15',0),(3,'SmsStatus','false',0),(4,'EmailStatus','false',0),(5,'centerNumber','8056148358',0);
/*!40000 ALTER TABLE `configuration` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `details`
--

DROP TABLE IF EXISTS `details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `details` (
  `id` int(11) NOT NULL,
  `device_id` int(11) NOT NULL,
  `name_of_maker` varchar(45) DEFAULT NULL,
  `date` varchar(45) DEFAULT NULL,
  `time` varchar(45) DEFAULT NULL,
  `latitude` varchar(45) DEFAULT NULL,
  `longtitude` varchar(45) DEFAULT NULL,
  `speed` varchar(45) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `veh_status` varchar(45) DEFAULT NULL,
  `gps_status` varchar(45) DEFAULT NULL,
  `fuel_level` varchar(45) DEFAULT NULL,
  `temperature_value` int(11) DEFAULT NULL,
  `sos_switch` varchar(45) DEFAULT NULL,
  `last_latitude` varchar(45) DEFAULT NULL,
  `last_longitude` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `details`
--

LOCK TABLES `details` WRITE;
/*!40000 ALTER TABLE `details` DISABLE KEYS */;
/*!40000 ALTER TABLE `details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `device_details`
--

DROP TABLE IF EXISTS `device_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `device_details` (
  `device_id` int(11) NOT NULL AUTO_INCREMENT,
  `device_type` varchar(45) NOT NULL,
  `created_on` datetime NOT NULL,
  `deleted` tinyint(1) DEFAULT NULL,
  `device_model_id` int(11) NOT NULL,
  `device_mobile_number` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`device_id`),
  KEY `fk_device_details_1_idx` (`device_model_id`),
  CONSTRAINT `fk_device_details_1` FOREIGN KEY (`device_model_id`) REFERENCES `device_model` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `device_details`
--

LOCK TABLES `device_details` WRITE;
/*!40000 ALTER TABLE `device_details` DISABLE KEYS */;
/*!40000 ALTER TABLE `device_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `device_feature`
--

DROP TABLE IF EXISTS `device_feature`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `device_feature` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `feature_name` varchar(45) DEFAULT NULL,
  `feature_text` varchar(45) NOT NULL,
  `feature_value` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `device_feature`
--

LOCK TABLES `device_feature` WRITE;
/*!40000 ALTER TABLE `device_feature` DISABLE KEYS */;
INSERT INTO `device_feature` VALUES (1,'blind spot','',''),(2,'location by phone call','',''),(3,'location by SMS','',''),(4,'geofence','Vehicle is out of boundary ',''),(5,'speed','Exceeded Speed Limit',''),(6,'mileage','',''),(7,'Accon','Acc is ON','FFFFF9FF'),(8,'BatteryStatus','Running in Inbuild Battery',''),(9,'engine','',''),(10,'SOS','',''),(11,'mic','',''),(12,'relay to remote cut off','',''),(13,'fuel','',''),(14,'temperature','',''),(15,'door','',''),(16,'Accoff','ACC is OFF','FFFFBBFF'),(17,'GpsStatus','GPS positioning data is not valid','V');
/*!40000 ALTER TABLE `device_feature` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `device_feature_mapping`
--

DROP TABLE IF EXISTS `device_feature_mapping`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `device_feature_mapping` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `model_id` int(11) NOT NULL,
  `feature_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_device_feature_mapping_1_idx` (`model_id`),
  KEY `fk_device_feature_mapping_2_idx` (`feature_id`),
  CONSTRAINT `fk_device_feature_mapping_1` FOREIGN KEY (`model_id`) REFERENCES `device_model` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `fk_device_feature_mapping_2` FOREIGN KEY (`feature_id`) REFERENCES `device_feature` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB AUTO_INCREMENT=50 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `device_feature_mapping`
--

LOCK TABLES `device_feature_mapping` WRITE;
/*!40000 ALTER TABLE `device_feature_mapping` DISABLE KEYS */;
INSERT INTO `device_feature_mapping` VALUES (1,1,1),(2,1,2),(3,1,3),(4,1,4),(5,1,5),(6,1,6),(7,1,7),(8,1,8),(9,1,9),(10,2,10),(11,2,11),(12,2,1),(13,2,2),(14,2,3),(15,2,4),(16,2,5),(17,2,6),(18,2,7),(19,2,8),(20,2,9),(21,3,10),(22,3,11),(23,3,1),(24,3,2),(25,3,3),(26,3,4),(27,3,5),(28,3,6),(29,3,9),(30,4,13),(31,4,14),(32,4,10),(33,4,1),(34,4,2),(35,4,3),(36,4,4),(37,4,5),(38,4,8),(39,4,9),(40,5,14),(41,5,12),(42,5,10),(43,5,11),(44,5,1),(45,5,2),(46,5,3),(47,5,4),(48,5,5),(49,5,6);
/*!40000 ALTER TABLE `device_feature_mapping` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `device_map`
--

DROP TABLE IF EXISTS `device_map`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `device_map` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `device_id` int(11) NOT NULL,
  `vech_id` int(11) NOT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_device_map_1_idx` (`device_id`),
  KEY `fk_device_map_2_idx` (`vech_id`),
  CONSTRAINT `fk_device_map_1` FOREIGN KEY (`device_id`) REFERENCES `device_details` (`device_id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `fk_device_map_2` FOREIGN KEY (`vech_id`) REFERENCES `vehicle_details` (`vech_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `device_map`
--

LOCK TABLES `device_map` WRITE;
/*!40000 ALTER TABLE `device_map` DISABLE KEYS */;
/*!40000 ALTER TABLE `device_map` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `device_model`
--

DROP TABLE IF EXISTS `device_model`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `device_model` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `device_model`
--

LOCK TABLES `device_model` WRITE;
/*!40000 ALTER TABLE `device_model` DISABLE KEYS */;
INSERT INTO `device_model` VALUES (1,'PG100B'),(2,'PG100M'),(3,'PG100E'),(4,'PG100S'),(5,'PG100A');
/*!40000 ALTER TABLE `device_model` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `emp_details`
--

DROP TABLE IF EXISTS `emp_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `emp_details` (
  `emp_id` int(11) NOT NULL AUTO_INCREMENT,
  `emp_code` varchar(45) DEFAULT NULL,
  `emp_name` varchar(45) NOT NULL,
  `license_id` varchar(45) NOT NULL,
  `created_on` datetime NOT NULL,
  `deleted` tinyint(1) NOT NULL,
  PRIMARY KEY (`emp_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `emp_details`
--

LOCK TABLES `emp_details` WRITE;
/*!40000 ALTER TABLE `emp_details` DISABLE KEYS */;
/*!40000 ALTER TABLE `emp_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `gforce`
--

DROP TABLE IF EXISTS `gforce`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `gforce` (
  `gforce_id` int(11) NOT NULL,
  `long` float DEFAULT NULL,
  `latt` float DEFAULT NULL,
  PRIMARY KEY (`gforce_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gforce`
--

LOCK TABLES `gforce` WRITE;
/*!40000 ALTER TABLE `gforce` DISABLE KEYS */;
/*!40000 ALTER TABLE `gforce` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `group1`
--

DROP TABLE IF EXISTS `group1`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `group1` (
  `group_id` int(11) NOT NULL AUTO_INCREMENT,
  `group_name` varchar(45) NOT NULL,
  `created_on` datetime NOT NULL,
  `deleted` int(11) NOT NULL,
  PRIMARY KEY (`group_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `group1`
--

LOCK TABLES `group1` WRITE;
/*!40000 ALTER TABLE `group1` DISABLE KEYS */;
/*!40000 ALTER TABLE `group1` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `group_map`
--

DROP TABLE IF EXISTS `group_map`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `group_map` (
  `group_map_id` int(11) NOT NULL,
  `sub_group_id` int(11) NOT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`group_map_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `group_map`
--

LOCK TABLES `group_map` WRITE;
/*!40000 ALTER TABLE `group_map` DISABLE KEYS */;
/*!40000 ALTER TABLE `group_map` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `group_map_details`
--

DROP TABLE IF EXISTS `group_map_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `group_map_details` (
  `group_map_id` int(11) NOT NULL,
  `vehi_id` int(11) NOT NULL,
  `id` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `group_map_details`
--

LOCK TABLES `group_map_details` WRITE;
/*!40000 ALTER TABLE `group_map_details` DISABLE KEYS */;
/*!40000 ALTER TABLE `group_map_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `message_notification`
--

DROP TABLE IF EXISTS `message_notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `message_notification` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `notification_message` varchar(45) DEFAULT NULL,
  `mobile_number` varchar(45) DEFAULT NULL,
  `read_data` int(11) DEFAULT NULL,
  `created_at` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `message_notification`
--

LOCK TABLES `message_notification` WRITE;
/*!40000 ALTER TABLE `message_notification` DISABLE KEYS */;
/*!40000 ALTER TABLE `message_notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sos_number`
--

DROP TABLE IF EXISTS `sos_number`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sos_number` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sos_veh_id` int(11) NOT NULL,
  `mob1` varchar(45) DEFAULT NULL,
  `mob2` varchar(45) DEFAULT NULL,
  `mob3` varchar(45) DEFAULT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_sos_number_1_idx` (`sos_veh_id`),
  CONSTRAINT `fk_sos_number_1` FOREIGN KEY (`sos_veh_id`) REFERENCES `vehicle_details` (`vech_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sos_number`
--

LOCK TABLES `sos_number` WRITE;
/*!40000 ALTER TABLE `sos_number` DISABLE KEYS */;
/*!40000 ALTER TABLE `sos_number` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sub_group1`
--

DROP TABLE IF EXISTS `sub_group1`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sub_group1` (
  `id` int(11) NOT NULL,
  `group_id` int(11) NOT NULL,
  `sub_group_name` varchar(45) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `deleted` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_sub_group1_1_idx` (`group_id`),
  CONSTRAINT `fk_sub_group1_1` FOREIGN KEY (`group_id`) REFERENCES `group1` (`group_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sub_group1`
--

LOCK TABLES `sub_group1` WRITE;
/*!40000 ALTER TABLE `sub_group1` DISABLE KEYS */;
/*!40000 ALTER TABLE `sub_group1` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_details`
--

DROP TABLE IF EXISTS `user_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `user_details` (
  `user_id` int(11) NOT NULL,
  `user_name` varchar(45) NOT NULL,
  `pswd` varchar(45) NOT NULL,
  `email_id` varchar(45) NOT NULL,
  `mobile` varchar(45) NOT NULL,
  `created_on` datetime NOT NULL,
  `deleted` tinyint(1) NOT NULL,
  `user_type_id` int(11) NOT NULL,
  `first_name` varchar(45) DEFAULT NULL,
  `last_name` varchar(45) DEFAULT NULL,
  `occupation` varchar(45) DEFAULT NULL,
  `profile_Pic` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  KEY `fk_user_details_1_idx` (`user_type_id`),
  CONSTRAINT `fk_user_details_1` FOREIGN KEY (`user_type_id`) REFERENCES `user_type` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_details`
--

LOCK TABLES `user_details` WRITE;
/*!40000 ALTER TABLE `user_details` DISABLE KEYS */;
INSERT INTO `user_details` VALUES (7,'bitrace','aca187634fc1b66ed1f1ce849e33984','aravindm9493@gmail.com','9992223331','2017-09-14 21:29:33',0,1,'aravind','aravind','Developer',NULL);
/*!40000 ALTER TABLE `user_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_type`
--

DROP TABLE IF EXISTS `user_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `user_type` (
  `id` int(11) NOT NULL,
  `name` varchar(45) DEFAULT NULL,
  `deleted` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_type`
--

LOCK TABLES `user_type` WRITE;
/*!40000 ALTER TABLE `user_type` DISABLE KEYS */;
INSERT INTO `user_type` VALUES (1,'admin',0),(2,'user',0);
/*!40000 ALTER TABLE `user_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `veh_engine_status`
--

DROP TABLE IF EXISTS `veh_engine_status`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `veh_engine_status` (
  `id` int(11) NOT NULL,
  `veh_id` int(11) DEFAULT NULL,
  `engine_status` int(11) DEFAULT NULL,
  `created_on` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_veh_engine_status_1_idx` (`veh_id`),
  CONSTRAINT `fk_veh_engine_status_1` FOREIGN KEY (`veh_id`) REFERENCES `vehicle_details` (`vech_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `veh_engine_status`
--

LOCK TABLES `veh_engine_status` WRITE;
/*!40000 ALTER TABLE `veh_engine_status` DISABLE KEYS */;
/*!40000 ALTER TABLE `veh_engine_status` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vehicle_details`
--

DROP TABLE IF EXISTS `vehicle_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `vehicle_details` (
  `vech_id` int(11) NOT NULL AUTO_INCREMENT,
  `vech_code` varchar(45) CHARACTER SET big5 NOT NULL,
  `vech_type` varchar(45) NOT NULL,
  `vech_number` varchar(45) NOT NULL,
  `vehi_speed` int(10) NOT NULL,
  `created_on` datetime NOT NULL,
  `geofence_time` datetime DEFAULT NULL,
  `vehicleStatus_time` datetime DEFAULT NULL,
  `gps_time` datetime DEFAULT NULL,
  `speed_time` datetime DEFAULT NULL,
  `fuel_time` varchar(45) DEFAULT NULL,
  `temp_time` varchar(45) DEFAULT NULL,
  `sos_time` varchar(45) DEFAULT NULL,
  `engine_status` int(11) NOT NULL DEFAULT '1',
  `deleted` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`vech_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vehicle_details`
--

LOCK TABLES `vehicle_details` WRITE;
/*!40000 ALTER TABLE `vehicle_details` DISABLE KEYS */;
/*!40000 ALTER TABLE `vehicle_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vehicle_map`
--

DROP TABLE IF EXISTS `vehicle_map`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `vehicle_map` (
  `id` int(11) NOT NULL,
  `vech_id` int(11) NOT NULL,
  `emp_id` int(11) NOT NULL,
  `created_on` datetime DEFAULT NULL,
  `deleted` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `fk_new_table_1_idx` (`vech_id`),
  KEY `fk_new_table_2_idx` (`emp_id`),
  CONSTRAINT `fk_new_table_1` FOREIGN KEY (`vech_id`) REFERENCES `vehicle_details` (`vech_id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `fk_new_table_2` FOREIGN KEY (`emp_id`) REFERENCES `emp_details` (`emp_id`) ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vehicle_map`
--

LOCK TABLES `vehicle_map` WRITE;
/*!40000 ALTER TABLE `vehicle_map` DISABLE KEYS */;
/*!40000 ALTER TABLE `vehicle_map` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2017-10-24 15:48:23

ALTER TABLE `pigeonadv`.`veh_engine_status` 
ADD COLUMN `send_status` INT NOT NULL DEFAULT 0 AFTER `created_on`;

-- 01-11-2017

UPDATE `pigeonadv`.`user_type` SET `name`='Admin' WHERE `id`='1';
UPDATE `pigeonadv`.`user_type` SET `name`='User' WHERE `id`='2';

ALTER TABLE `pigeonadv`.`action_map` 
DROP FOREIGN KEY `fk_action_map_4`;
ALTER TABLE `pigeonadv`.`action_map` 
CHANGE COLUMN `group_id` `sub_group_id` INT(11) NOT NULL ,
ADD INDEX `fk_action_map_4_idx` (`sub_group_id` ASC),
DROP INDEX `fk_action_map_4_idx` ;
ALTER TABLE `pigeonadv`.`action_map` 
ADD CONSTRAINT `fk_action_map_4`
  FOREIGN KEY (`sub_group_id`)
  REFERENCES `pigeonadv`.`sub_group1` (`id`)
  ON DELETE NO ACTION
  ON UPDATE NO ACTION;

UPDATE `pigeonadv`.`alert` SET `deleted`='1' WHERE `id`='3';
UPDATE `pigeonadv`.`alert` SET `deleted`='1' WHERE `id`='5';
UPDATE `pigeonadv`.`alert` SET `deleted`='1' WHERE `id`='6';
UPDATE `pigeonadv`.`alert` SET `deleted`='1' WHERE `id`='7';
UPDATE `pigeonadv`.`alert` SET `alert_txt`='Vehicle is out of boundary ', `deleted`='0' WHERE `id`='8';
UPDATE `pigeonadv`.`alert` SET `action_type`='sos button', `alert_txt`='SoS button is pressed' WHERE `id`='10';

ALTER TABLE pigeonadv.boundary 
ADD COLUMN boundary_status INT NULL DEFAULT 0 AFTER boundary_line;

ALTER TABLE pigeonadv.boundary 
ADD COLUMN created_at DATETIME NULL AFTER boundary_status;


INSERT INTO `pigeonadv`.`configuration` (`id`, `Name`, `Value`, `deleted`) VALUES ('6', 'INTERVAL', '15', '0');

UPDATE `pigeonadv`.`alert` SET `action_type`='boundary' WHERE `id`='8';

-- 04-11-2017

ALTER TABLE `pigeonadv`.`details` 
ADD COLUMN `boundry_exceeded` INT NOT NULL DEFAULT 0 AFTER `last_longitude`;

UPDATE `pigeonadv`.`alert` SET `alert_txt`='SOS button is pressed' WHERE `id`='10';
UPDATE `pigeonadv`.`alert` SET `alert_txt`='Exceeded speed limit' WHERE `id`='1';

ALTER TABLE `pigeonadv`.`details` 
ADD COLUMN `speed_exceeded` INT NOT NULL DEFAULT 0 AFTER `boundry_exceeded`;


-- 13-11-2017

CREATE TABLE `pigeonadv`.`message_status` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `message` VARCHAR(100) NULL,
  `sms_status` INT NULL,
  `email_status` INT NULL,
  `mobile_number` VARCHAR(45) NULL,
  `email_id` VARCHAR(45) NULL,
  PRIMARY KEY (`id`));

  ALTER TABLE `pigeonadv`.`message_status` 
CHANGE COLUMN `sms_status` `sms_status` INT(11) NULL DEFAULT 0 ,
CHANGE COLUMN `email_status` `email_status` INT(11) NULL DEFAULT 0 ;

  

ALTER TABLE `pigeonadv`.`message_notification` 
CHANGE COLUMN `notification_message` `notification_message` VARCHAR(150) NULL DEFAULT NULL ;



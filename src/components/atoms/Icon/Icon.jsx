import './Icon.css';
import { 
  FaHome, 
  FaVirus, 
  FaHeart, 
  FaBrain, 
  FaLungs, 
  FaTint, 
  FaInfoCircle, 
  FaPhone, 
  FaSearch, 
  FaFilter, 
  FaArrowRight, 
  FaTimes, 
  FaBars,
  FaArrowLeft,
  FaClipboardList,
  FaPills,
  FaShieldAlt,
  FaClock,
  FaExclamationTriangle,
  FaStethoscope,
  FaUserMd,
  FaHospital,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
  FaEye,
  FaBookMedical,
  FaFirstAid,
  FaHandsWash,
  FaThermometerHalf,
  FaHeadSideCough,
  FaAllergies,
  FaAmbulance,
  FaUserInjured,
  FaSyringe,
  FaXRay,
  FaMicroscope,
  FaHeartbeat,
  FaLungsVirus
} from 'react-icons/fa';

import {
  MdMedicalServices,
  MdLocalHospital,
  MdHealthAndSafety,
  MdBiotech,
  MdCoronavirus,
  MdMonitorHeart,
  MdBloodtype,
  MdPsychology,
  MdAir,
  MdSchedule,
  MdSevereCold,
  MdVaccines
} from 'react-icons/md';

import {
  IoBody,
  IoAlertCircle,
  IoWarning,
  IoCheckmarkCircle,
  IoInformationCircle,
  IoCallOutline,
  IoHomeOutline,
  IoSearchOutline,
  IoMenuOutline,
  IoCloseOutline
} from 'react-icons/io5';

const Icon = ({ 
  name, 
  size = 'medium', 
  color = 'default',
  className = '',
  ...props 
}) => {
  const iconClass = `icon icon--${size} icon--${color} ${className}`.trim();
  
  const icons = {
    // Navigation
    home: FaHome,
    disease: FaVirus,
    info: FaInfoCircle,
    contact: FaPhone,
    search: FaSearch,
    filter: FaFilter,
    menu: FaBars,
    close: FaTimes,
    arrow: FaArrowRight,
    back: FaArrowLeft,
    chevronRight: FaChevronRight,
    chevronDown: FaChevronDown,
    chevronUp: FaChevronUp,
    
    // Medical
    heart: FaHeart,
    brain: FaBrain,
    lungs: FaLungs,
    blood: FaTint,
    stethoscope: FaStethoscope,
    doctor: FaUserMd,
    hospital: FaHospital,
    medical: MdMedicalServices,
    health: MdHealthAndSafety,
    biotech: MdBiotech,
    coronavirus: MdCoronavirus,
    heartbeat: FaHeartbeat,
    bloodtype: MdBloodtype,
    psychology: MdPsychology,
    air: MdAir,
    body: IoBody,
    
    // Symptoms & Treatment
    symptoms: FaClipboardList,
    treatment: FaPills,
    prevention: FaShieldAlt,
    time: FaClock,
    severity: FaExclamationTriangle,
    temperature: FaThermometerHalf,
    cough: FaHeadSideCough,
    allergies: FaAllergies,
    emergency: FaAmbulance,
    patient: FaUserInjured,
    injection: FaSyringe,
    xray: FaXRay,
    microscope: FaMicroscope,
    vaccine: MdVaccines,
    
    // UI Elements
    eye: FaEye,
    book: FaBookMedical,
    firstaid: FaFirstAid,
    handwash: FaHandsWash,
    schedule: MdSchedule,
    cold: MdSevereCold,
    
    // Status
    alert: IoAlertCircle,
    warning: IoWarning,
    success: IoCheckmarkCircle,
    
    // Alternative versions
    homeOutline: IoHomeOutline,
    searchOutline: IoSearchOutline,
    menuOutline: IoMenuOutline,
    closeOutline: IoCloseOutline,
    infoOutline: IoInformationCircle,
    contactOutline: IoCallOutline
  };
  
  const IconComponent = icons[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return <span className={iconClass} {...props}>?</span>;
  }
  
  return (
    <IconComponent className={iconClass} {...props} />
  );
};

export default Icon;

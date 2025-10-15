import { Patient } from "@/types/patient";

export const mockPatients: Patient[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    contact: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    address: "123 MG Road, Mumbai, Maharashtra",
    bloodType: "O+",
    lastVisit: "2025-10-10",
    condition: "Hypertension"
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    contact: "+91 98765 43211",
    email: "priya.sharma@email.com",
    address: "456 Park Street, Kolkata, West Bengal",
    bloodType: "A+",
    lastVisit: "2025-10-12",
    condition: "Diabetes Type 2"
  },
  {
    id: 3,
    name: "Mohammed Ali",
    age: 58,
    gender: "Male",
    contact: "+91 98765 43212",
    email: "mohammed.ali@email.com",
    address: "789 Nizam Street, Hyderabad, Telangana",
    bloodType: "B+",
    lastVisit: "2025-10-08",
    condition: "Arthritis"
  },
  {
    id: 4,
    name: "Lakshmi Iyer",
    age: 28,
    gender: "Female",
    contact: "+91 98765 43213",
    email: "lakshmi.iyer@email.com",
    address: "321 Beach Road, Chennai, Tamil Nadu",
    bloodType: "AB+",
    lastVisit: "2025-10-14",
    condition: "Asthma"
  },
  {
    id: 5,
    name: "Amit Patel",
    age: 41,
    gender: "Male",
    contact: "+91 98765 43214",
    email: "amit.patel@email.com",
    address: "567 Ashram Road, Ahmedabad, Gujarat",
    bloodType: "O-",
    lastVisit: "2025-10-11",
    condition: "Migraine"
  },
  {
    id: 6,
    name: "Sneha Reddy",
    age: 35,
    gender: "Female",
    contact: "+91 98765 43215",
    email: "sneha.reddy@email.com",
    address: "890 Banjara Hills, Hyderabad, Telangana",
    bloodType: "A-",
    lastVisit: "2025-10-13",
    condition: "Thyroid Disorder"
  },
  {
    id: 7,
    name: "Vikram Singh",
    age: 52,
    gender: "Male",
    contact: "+91 98765 43216",
    email: "vikram.singh@email.com",
    address: "234 Cantonment, Pune, Maharashtra",
    bloodType: "B-",
    lastVisit: "2025-10-09",
    condition: "Heart Disease"
  },
  {
    id: 8,
    name: "Anjali Mehta",
    age: 29,
    gender: "Female",
    contact: "+91 98765 43217",
    email: "anjali.mehta@email.com",
    address: "678 Civil Lines, Delhi",
    bloodType: "AB-",
    lastVisit: "2025-10-15",
    condition: "PCOS"
  }
];

export const fetchPatients = (): Promise<Patient[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPatients);
    }, 800);
  });
};

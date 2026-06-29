import {
  Search,
  UserRound,
  CalendarDays,
  Phone,
  Mail,
} from "lucide-react";

const patients = [
  {
    id: 1,
    name: "John Doe",
    age: 29,
    diagnosis: "Generalized Anxiety",
    therapist: "Dr. Sarah Wilson",
    phone: "+1 555 123 4567",
    email: "john@example.com",
    lastVisit: "29 Jun 2026",
    risk: "Low",
  },
  {
    id: 2,
    name: "Emma Watson",
    age: 34,
    diagnosis: "Depression",
    therapist: "Dr. Sarah Wilson",
    phone: "+1 555 222 9876",
    email: "emma@example.com",
    lastVisit: "28 Jun 2026",
    risk: "Medium",
  },
  {
    id: 3,
    name: "Michael Scott",
    age: 42,
    diagnosis: "Panic Disorder",
    therapist: "Dr. James",
    phone: "+1 555 444 5555",
    email: "michael@example.com",
    lastVisit: "25 Jun 2026",
    risk: "High",
  },
];

export default function PatientsPage() {
  return (
    <div className="patients-page">

      <div className="page-header">
        <div>
          <h1>Patients</h1>
          <p>Manage therapist patients and clinical records.</p>
        </div>

        <div className="patient-count">
          {patients.length} Patients
        </div>
      </div>

      <div className="patient-search">

        <Search size={18} />

        <input
          placeholder="Search patient..."
        />

      </div>

      <div className="patient-grid">

        {patients.map((patient) => (

          <div className="patient-card" key={patient.id}>

            <div className="patient-top">

              <div className="avatar">
                <UserRound size={26} />
              </div>

              <div>

                <h3>{patient.name}</h3>

                <p>
                  {patient.age} years • {patient.diagnosis}
                </p>

              </div>

              <span className={`risk ${patient.risk.toLowerCase()}`}>
                {patient.risk}
              </span>

            </div>

            <div className="patient-info">

              <div>

                <Phone size={16} />

                <span>{patient.phone}</span>

              </div>

              <div>

                <Mail size={16} />

                <span>{patient.email}</span>

              </div>

              <div>

                <CalendarDays size={16} />

                <span>{patient.lastVisit}</span>

              </div>

            </div>

            <div className="patient-footer">

              <button>
                View Profile
              </button>

              <button>
                Start Session
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
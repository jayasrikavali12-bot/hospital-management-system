const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const response = await fetch("http://localhost:3000/api/users/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        document.getElementById("message").innerText = data.message;

        if (response.ok) {
            window.location.href = "login.html";
        }
    });
}
async function loadDashboard() {

    const doctors = await fetch("http://localhost:3000/doctors");
    const doctorData = await doctors.json();

    document.getElementById("doctorCount").innerText = doctorData.length;

    const patients = await fetch("http://localhost:3000/patients");
    const patientData = await patients.json();

    document.getElementById("patientCount").innerText = patientData.length;

    const appointments = await fetch("http://localhost:3000/appointments");
    const appointmentData = await appointments.json();

    document.getElementById("appointmentCount").innerText = appointmentData.length;

}

if(document.getElementById("doctorCount")){
    loadDashboard();
}
// Doctor Management

const doctorForm = document.getElementById("doctorForm");

if (doctorForm) {
    doctorForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const specialization = document.getElementById("specialization").value;
        const phone = document.getElementById("phone").value;

        const response = await fetch("http://localhost:3000/doctors", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                specialization,
                phone
            })
        });

        const data = await response.json();

        alert("Doctor added successfully!");

        loadDoctors();
    });
}

async function loadDoctors() {
    const response = await fetch("http://localhost:3000/doctors");
    const doctors = await response.json();

    const doctorList = document.getElementById("doctorList");

    if (!doctorList) return;

    doctorList.innerHTML = "";

    doctors.forEach((doctor) => {
        doctorList.innerHTML += `
            <li>
                ${doctor.name} - ${doctor.specialization} - ${doctor.phone}
                <button onclick="editDoctor('${doctor._id}')">Edit</button>
                <button onclick="deleteDoctor('${doctor._id}')">Delete</button>
            </li>
        `;
    });
}

if (document.getElementById("doctorList")) {
    loadDoctors();
}

const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
    appointmentForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const patient = document.getElementById("patient").value;
        const doctor = document.getElementById("doctor").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        const response = await fetch("http://localhost:3000/appointments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                patient,
                doctor,
                date,
                time
            })
        });

        if (response.ok) {
            alert("Appointment booked successfully");
            appointmentForm.reset();
            loadAppointments();
        } else {
            alert("Failed to book appointment");
        }
    });
}
async function loadAppointments() {
    const response = await fetch("http://localhost:3000/appointments");
    const appointments = await response.json();

    const list = document.getElementById("appointmentList");
    if (!list) return;

    list.innerHTML = "";

    appointments.forEach(app => {
        list.innerHTML += `
            <li>${app.patient} - ${app.doctor} - ${new Date(app.date).toLocaleDateString()} - ${app.time}
                <button onclick="editAppointment('${app._id}')">Edit</button>
                <button onclick="deleteAppointment('${app._id}')">Delete</button>
            </li>
        `;
    });
}
    async function editAppointment(id) {
    const patient = prompt("Enter new Patient:");
    const doctor = prompt("Enter new Doctor:");
    const date = prompt("Enter new Date (YYYY-MM-DD):");
    const time = prompt("Enter new Time (HH:MM):");

    if (!patient || !doctor || !date || !time) {
        return;
    }

    const response = await fetch(`http://localhost:3000/appointments/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            patient,
            doctor,
            date,
            time
        })
    });

    if (response.ok) {
        alert("Appointment updated successfully");
        loadAppointments();
    } else {
        alert("Failed to update appointment");
    }
}

async function deleteAppointment(id) {
    const confirmDelete = confirm("Are you sure you want to delete this appointment?");

    if (!confirmDelete) {
        return;
    }

    const response = await fetch(`http://localhost:3000/appointments/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Appointment deleted successfully");
        loadAppointments();
    } else {
        alert("Failed to delete appointment");
    }
}

if (document.getElementById("appointmentList")) {
    loadAppointments();
}
async function editDoctor(id) {
    const newName = prompt("Enter new doctor name:");
    const newSpecialization = prompt("Enter new specialization:");
    const newPhone = prompt("Enter new phone number:");

    if (!newName || !newSpecialization || !newPhone) {
        return;
    }

        const response = await fetch(`http://localhost:3000/doctors/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: newName,
            specialization: newSpecialization,
            phone: newPhone
        })
    });

    if (response.ok) {
        alert("Doctor updated successfully");
        loadDoctors();
    } else {
        alert("Failed to update doctor");
    }
}
async function deleteDoctor(id) {
    const confirmDelete = confirm("Are you sure you want to delete this doctor?");

    if (!confirmDelete) return;

    const response = await fetch(`http://localhost:3000/doctors/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Doctor deleted successfully");
        loadDoctors();
    } else {
        alert("Failed to delete doctor");
    }
}
async function loadPatients() {
    const response = await fetch("http://localhost:3000/patients");
    const patients = await response.json();

    const patientList = document.getElementById("patientList");
    if (!patientList) return;

    patientList.innerHTML = "";

    patients.forEach((patient) => {
        patientList.innerHTML += `
            <li>
                ${patient.name} - ${patient.age} - ${patient.disease}
                <button onclick="editPatient('${patient._id}')">Edit</button>
                <button onclick="deletePatient('${patient._id}')">Delete</button>
            </li>
        `;
    });
}
const patientForm = document.getElementById("patientForm");

if (patientForm) {
    patientForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;
        const disease = document.getElementById("disease").value;

        const response = await fetch("http://localhost:3000/patients", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                age,
                disease
            })
        });

        if (response.ok) {
            alert("Patient added successfully");
            patientForm.reset();
            loadPatients();
        } else {
            alert("Failed to add patient");
        }
    });

    loadPatients();
}
async function editPatient(id) {
    const newName = prompt("Enter new patient name:");
    const newAge = prompt("Enter new age:");
    const newDisease = prompt("Enter new disease:");

    if (!newName || !newAge || !newDisease) {
        return;
    }

    const response = await fetch(`http://localhost:3000/patients/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: newName,
            age: newAge,
            disease: newDisease
        })
    });

    if (response.ok) {
        alert("Patient updated successfully");
        loadPatients();
    } else {
        alert("Failed to update patient");
    }
}
async function deletePatient(id) {
    const confirmDelete = confirm("Are you sure you want to delete this patient?");
    if (!confirmDelete) return;

    const response = await fetch(`http://localhost:3000/patients/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Patient deleted successfully");
        loadPatients();
    } else {
        alert("Failed to delete patient");
    }
}
const billingForm = document.getElementById("billingForm");
if (billingForm) {
    billingForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const patient = document.getElementById("patient").value;
        const consultationFee = document.getElementById("consultationFee").value;
        const medicineFee = document.getElementById("medicineFee").value;
        const testFee = document.getElementById("testFee").value;
        const total =Number(consultationFee)+Number(medicineFee)
+Number(testFee);
        const response = await fetch("http://localhost:3000/billings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                patient,
                consultationFee,
                medicineFee,
                testFee,
                total
            })
        });

        if (response.ok) {
            alert("Bill Generated Successfully");
            billingForm.reset();
            loadBills();
        } else {
            alert("Failed to generate bill");
        }
    });
}
async function loadBills() {
    const response = await fetch("http://localhost:3000/billings");
    const bills = await response.json();

    const list = document.getElementById("billingList");
    if (!list) return;
    list.innerHTML = "";
    bills.forEach(bill => {
        const total =
            Number(bill.consultationFee) +
            Number(bill.medicineFee) +
            Number(bill.testFee);
        list.innerHTML += `
        <li>
            ${bill.patient} - Total: ₹${total}
        </li>`;
    });
}

if (document.getElementById("billingList")) {
    loadBills();
}
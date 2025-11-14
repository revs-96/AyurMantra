import { useState } from "react";
import axios from "axios";
import {
  Box, FormControl, FormLabel, Input, Button, Select, Heading, Alert, AlertIcon,
} from "@chakra-ui/react";

export default function BookingForm() {
  const [patientName, setPatientName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      await axios.post("http://127.0.0.1:8000/api/v1/appointments", {
        patient_name: patientName,
        appointment_date: appointmentDate,
        doctor_name: doctorName,
        status,
      });
      setSuccess("Appointment booked successfully");
      setPatientName("");
      setAppointmentDate("");
      setDoctorName("");
      setStatus("Pending");
    } catch (e) {
      setError("Failed to book appointment");
    }
  };

  return (
    <Box maxW="md" mx="auto" mt={10} p={5} borderWidth="1px" borderRadius="md" bg="gray.50">
      <Heading mb={6}>Book Appointment</Heading>
      <form onSubmit={handleSubmit}>
        <FormControl mb={4} isRequired>
          <FormLabel>Patient Name</FormLabel>
          <Input value={patientName} onChange={(e) => setPatientName(e.target.value)} />
        </FormControl>
        <FormControl mb={4} isRequired>
          <FormLabel>Appointment Date</FormLabel>
          <Input type="datetime-local" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} />
        </FormControl>
        <FormControl mb={4} isRequired>
          <FormLabel>Doctor Name</FormLabel>
          <Input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Status</FormLabel>
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Cancelled</option>
          </Select>
        </FormControl>
        {error && (
          <Alert status="error" mb={4}>
            <AlertIcon />
            {error}
          </Alert>
        )}
        {success && (
          <Alert status="success" mb={4}>
            <AlertIcon />
            {success}
          </Alert>
        )}
        <Button colorScheme="teal" type="submit" width="full">Book</Button>
      </form>
    </Box>
  );
}

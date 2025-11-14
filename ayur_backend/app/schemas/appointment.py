from pydantic import BaseModel
from datetime import datetime

class AppointmentBase(BaseModel):
    patient_name: str
    appointment_date: datetime
    doctor_name: str
    status: str

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentResponse(AppointmentBase):
    id: int

    class Config:
        orm_mode = True

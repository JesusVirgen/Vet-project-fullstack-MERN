import { createContext, useState, useEffect } from "react";
import axiosClient from '../config/axios'
import useAuth from "../hooks/useAuth";

const PatientsContext = createContext()

export const PatientsProvider = ({children}) => {

    const [patients, setPatients] = useState([])
    const [patient, setPatient] = useState({})
    const { auth } = useAuth();

    useEffect(() => {
        const getPatients = async () => {
            try {
                const token = localStorage.getItem('token')
                if(!token) return

                const config =  {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
                const { data } = await axiosClient('/patients', config)
                setPatients(data)
            } catch (error) {
                console.log(error) 
            }
        }
        getPatients()
    }, [auth])

    const savePatient = async (patient) => {

        const token = localStorage.getItem('token')
        const config =  {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }

        if(patient.id) {
            try {
                const { data } = await axiosClient.put(`/patients/${patient.id}`, patient, config)
                const patientUpdated = patients.map( patientState => patientState._id === data._id ? data : patientState )

                setPatients(patientUpdated)
            } catch (error) {
                console.log(error)
            }
        } else {
            try {
                const { data } = await axiosClient.post('/patients', patient, config)
                const { createAt, updatedAt, __v, ...patientSave } = data
                
                setPatients([patientSave, ...patients])
            } catch (error) {
                console.log(error.response.data.msg)
            }
        }try {
                const { data } = await axiosClient.post('/patients', patient, config)
                const { createAt, updatedAt, __v, ...patientSave } = data
                
                setPatients([patientSave, ...patients])
            } catch (error) {
                console.log(error.response.data.msg)
            }
    }

    const setEdit = (patient) => {
        setPatient(patient)
    }

    const deletePatient = async id => {
        const confirmAlert = confirm('Do you want detele this register?')

        if(confirmAlert) {
            try {
                const token = localStorage.getItem('token')
                const config =  {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }

                const { data } = await axiosClient.delete(`/patients/${id}`, config)
                const patientUpdated = patients.filter( patientState => patientState._id !== id )
                setPatients(patientUpdated)
            } catch (error) {
                console.log(error)
            }
        }
    }

    return(
        <PatientsContext.Provider value={{ patients, savePatient, setEdit, patient, deletePatient }}>
            {children}
        </PatientsContext.Provider>
    )

}

export default PatientsContext;
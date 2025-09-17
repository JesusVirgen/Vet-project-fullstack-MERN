import { useState, useEffect } from "react"
import Alert from "./Alert"
import usePatients from "../hooks/usePatients"

const Form = () => {
    const [name, setName] = useState('')
    const [property, setProperty] = useState('')
    const [email, setEmail] = useState('')
    const [discharge, setDischarge] = useState('')
    const [symptoms, setSymptoms] = useState('')
    const [id, setId] = useState(null)

    const [alert, setAlert] = useState({})

    const { savePatient, patient } = usePatients()
    
    useEffect(() => {
        if(patient?.name) {
            setName(patient.name)
            setProperty(patient.property)
            setEmail(patient.email)
            setDischarge(patient.discharge)
            setSymptoms(patient.symptoms)
            setId(patient._id)
        }
    }, [patient])

    const handleSubmit = e => {
        e.preventDefault()

        if([name, property, email, discharge, symptoms].includes('')) {
            setAlert({
                msg: 'All fields are required',
                error: true
            })
            return
        }

        savePatient({ name, property, email, discharge, symptoms, id })
        setAlert({ msg: 'Added Succesfully' })
        setName('')
        setProperty('')
        setEmail('')
        setDischarge('')
        setSymptoms('')
        setId('')
    }

    const { msg } = alert
    return (
        <>
            <h2 className="font-black text-3xl text-center">Patient administrator</h2>

            <p className="text-xl mt-5 mb-10 text-center">
                You add your patients and {''}
                <span className="text-indigo-600 font-bold"> Manager</span>
            </p>

            {msg && <Alert alert={alert} />}

            <form className="bg-white py-10 px-5  mb-10 lg:mb-0 shadow-md rounded-md" onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label htmlFor="name" className="text-gray-700 uppercase font-bold">Property name</label>
                    <input id="name" type="text" placeholder="Pet's name" className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md" value={name} onChange={e => setName(e.target.value)} />
                </div>

                <div className="mb-5">
                    <label htmlFor="property" className="text-gray-700 uppercase font-bold">Property name</label>
                    <input id="property" type="text" placeholder="Property name" className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md" value={property} onChange={e => setProperty(e.target.value)} />
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="text-gray-700 uppercase font-bold">Property email</label>
                    <input id="email" type="text" placeholder="Property email" className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md" value={email} onChange={e => setEmail(e.target.value)} />
                </div>discharge

                <div className="mb-5">
                    <label htmlFor="discharge" className="text-gray-700 uppercase font-bold">Discharge</label>
                    <input id="discharge" type="date" placeholder="Discharge" className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md" value={discharge} onChange={e => setDischarge(e.target.value)} />
                </div>

                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-gray-700 uppercase font-bold">Symptoms</label>
                    <textarea id="symptoms" placeholder="Descriibe the symptoms" className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md" value={symptoms} onChange={e => setSymptoms(e.target.value)} />
                </div>

                <input type="submit" className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors" value={ id ? "Save Changes" : "Add Patient" } />
            </form>
        </>
    )
}

export default Form
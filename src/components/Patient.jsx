import { useActionState } from "react"
import usePatients from "../hooks/usePatients"

const Patient = ({patient}) => {

    const { setEdit, deletePatient } = usePatients()
    
    const { email, discharge, name, property, symptoms, _id } = patient

    const dateFormat = (date) => {
        const newDate = new Date(date)
        return new Intl.DateTimeFormat('en-US', {dataStyle: 'long'}).format(newDate)
    }

    return (
        <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl">
            <p className="font-bold uppercase text-indigo-700 my-2"> Name: {''}
                <span className="font-normal normal-case text-black">{name}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Property: {''}
                <span className="font-normal normal-case text-black">{property}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Email: {''}
                <span className="font-normal normal-case text-black">{email}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Discharge: {''}
                <span className="font-normal normal-case text-black">{dateFormat(discharge)}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Symptoms: {''}
                <span className="font-normal normal-case text-black">{symptoms}</span>
            </p>

            <div className="flex justify-between my-5">
                <button type="button" className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white uppercase font-bold rounded-lg" onClick={() => setEdit(patient)}>Edit</button>
                <button type="button" className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white uppercase font-bold rounded-lg" onClick={() => deletePatient(_id)}>Delete</button>
            </div>
        </div>
    )
}

export default Patient
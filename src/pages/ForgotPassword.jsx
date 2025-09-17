import { useState } from 'react';
import { Link } from "react-router-dom";
import Alert from '../components/Alert';
import axiosClient from '../config/axios';

function ForgotPassword() {
    const [ email, setEmaiil ] = useState('')
    const [alert, setAlert] = useState({})

    const handleSubmit = async e => {
        e.preventDefault()

        if(email === '' || email.length < 6){
            setAlert({msg: 'The email is required', error: true})
            return
        }

        try {
            const { data } = await axiosClient.post('/vets/forgot-password', { email })
            console.log(data)

            setAlert({msg: data.msg})
        } catch (error) {
            setAlert({
                msg: error.response.data.msg,
                error: true
            })
        }
    }

    const { msg } = alert

    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">
                    Recover your access and don't lose {""}
                    <span className="text-black">your Patients</span>
                </h1>
            </div>

            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">

                {msg &&  <Alert alert={alert} />}
                <form onSubmit={handleSubmit}>
                    <div className="my-5">
                        <label className="uppercase text-gray-600 block text-xl font-bold">
                            Email
                        </label>
                        <input type="email" placeholder="Register Email" value={email} onChange={e => setEmaiil(e.target.value)} className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" />
                    </div>
                    <input type="submit" value="Send instructions" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppecase font-bold mt-5 hover:bg-indigo-800 cursor-pointer md:w-auto" />
                </form>

                <nav className="mt-10 lg:flex lg:justify-between">
                    <Link className="block text-center my-5 text-gray-500" to="/register">You have a account? Login</Link>
                    <Link className="block text-center my-5 text-gray-500" to="/register">You don't have an account? Register now!</Link>
                </nav>
            </div>
        </>
    )
}

export default ForgotPassword
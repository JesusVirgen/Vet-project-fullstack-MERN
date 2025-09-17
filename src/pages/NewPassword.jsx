import { useState, useEffect } from "react"
import { useParams, Link } from 'react-router-dom'
import Alert from '../components/Alert'
import axiosClient from "../config/axios"

const newPassword = () => {
    const [password, setPassword] = useState('')
    const [alert, setAlert] = useState({})
    const [validToken, setValidToken] = useState(false)
    const [passwordModified, setPasswordModified] = useState(false)

    const params = useParams()
    const { token } = params
    
    useEffect(()  => {
        const checkToken = async () => {
            try {
                await axiosClient(`/vets/forgot-password/${token}`)
                setAlert({
                    msg: 'Insert your new password'
                })
                setValidToken(true)
            } catch (error) {
                setAlert({
                    msg: 'There was an error with the link',
                    error: true
                })
            }
        }
        checkToken()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(password.length <  6) {
            setAlert({
                msg: 'The password must be 6 caracters minimun',
                error: true
            })
            return
        }

        try {
            const url = `/vets/forgot-password/${token}`
            const { data } = await axiosClient.post(url, { password })

            setPasswordModified(true)

            setAlert({
                msg: data.msg
            })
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
                    Restore your password and not found access to {""}
                    <span className="text-black">your Patients</span>
                </h1>
            </div>

            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
                { msg && <Alert  alert={alert} /> }
                { validToken && (
                    <>
                        <form onSubmit={handleSubmit}>
                            <div className="my-5">
                                <label className="uppercase text-gray-600 block text-xl font-bold">
                                    New Password
                                </label>
                                <input type="password" placeholder="New Password" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" value={password} onChange={ e => setPassword(e.target.value) }  />
                            </div>
                            <input type="submit" value="Save New Password" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppecase font-bold mt-5 hover:bg-indigo-800 cursor-pointer md:w-auto" />
                        </form>
                    </>
                ) }

                { passwordModified &&  <Link className="block text-center my-5 text-gray-500" to="/register">Login</Link> }
            </div>
            
        </>
    )
}

export default newPassword
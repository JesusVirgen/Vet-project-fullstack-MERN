import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Alert from '../components/Alert'
import axiosClient from '../config/axios'

function ConfirmAcount() {
    const [acountConfirmed, setAcountConfirmed] = useState(false)
    const [loading, setLoading] = useState(true)
    const [alert, setAlert] = useState({})
    const params = useParams();
    const { id } = params;

    useEffect(() => {
        const confirmAcount = async () => {
            try {
                const url = `/vets/confirm/${id}`;
                const { data } = await axiosClient(url);

                setAcountConfirmed(true);
                setAlert({
                    msg: data.msg,
                    error: false
                })
            } catch (error) {
                setAlert({
                    msg: error.response.data.msg,
                    error: true
                })
            }

            setLoading(false);
        };
        confirmAcount();
    }, [])

    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">
                    Confirm your Account and start manage it {""}
                    <span className="text-black">your Patients</span>
                </h1>
            </div>

            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
                {!loading &&  <Alert alert={alert} />}

                {acountConfirmed && (
                    <Link className='block text-center my-5 text-gray-500' to="/">Login </ Link> 
                )}
            </div>
        </>
    )
}

export default ConfirmAcount
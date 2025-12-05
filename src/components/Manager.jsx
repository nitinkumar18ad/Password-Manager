import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCopy, FaEdit, FaTrash, FaEye, FaEyeSlash, FaPlus, FaSave, FaSearch } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [showPassword, setShowPassword] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const getPasswords = async () => {
        try {
            let req = await fetch("http://localhost:3000/", { cache: "no-store" })
            if (req.ok) {
                let Passwords = await req.json()
                setPasswordArray(Passwords)
            }
        } catch (error) {
            console.error("Failed to fetch passwords:", error)
        }
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const copyText = (text) => {
        toast.success('Copied to clipboard!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            // If we are editing an existing password
            if (form._id) {
                // Optimistic update
                const updatedArray = passwordArray.map(item => item._id === form._id ? form : item);
                setPasswordArray(updatedArray);

                try {
                    await fetch(`http://localhost:3000/${form._id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(form)
                    })
                    toast.success('Password updated!', { theme: "dark" });
                    getPasswords();
                } catch (error) {
                    toast.error('Error updating password!', { theme: "dark" });
                    getPasswords();
                }
            } else {
                // Create new password
                try {
                    let res = await fetch("http://localhost:3000/", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(form)
                    })
                    let data = await res.json()

                    if (data.success) {
                        toast.success('Password saved!', { theme: "dark" });
                        if (data.result && data.result.insertedId) {
                            const newEntry = { ...form, _id: data.result.insertedId };
                            setPasswordArray([...passwordArray, newEntry]);
                        } else {
                            await getPasswords()
                        }
                    } else {
                        toast.error('Error saving password', { theme: "dark" });
                    }
                } catch (error) {
                    toast.error('Connection error', { theme: "dark" });
                }
            }

            setform({ site: "", username: "", password: "" })
        }
        else {
            toast.warn('Fields must be > 3 chars.');
        }
    }

    const deletePassword = async (id) => {
        let c = confirm("Do you really want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item._id !== id))
            await fetch(`http://localhost:3000/${id}`, { method: "DELETE" })
            toast.success('Password deleted!', { theme: "dark" });
        }
    }

    const editPassword = (id) => {
        const passToEdit = passwordArray.find(i => i._id === id)
        setform(passToEdit)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const filteredPasswords = passwordArray.filter(item =>
        item.site.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='min-h-[85vh] w-full pb-20'>
            <ToastContainer />

            <div className='absolute inset-0 -z-10 h-full w-full'>
                {/* Background is handled in body CSS now */}
            </div>

            <div className='p-4 md:mycontainer max-w-6xl mx-auto'>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-10'
                >
                    <h1 className='text-5xl font-bold text-white mb-4 tracking-tight'>
                        <span className='invisible'>Pass</span>
                        <div className='relative inline-block'>
                            <span className='absolute -inset-1 rounded-lg bg-green-500/20 blur-xl'></span>
                            <span className='relative text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600'>
                                Your Digital Vault
                            </span>
                        </div>
                    </h1>
                    <p className='text-slate-400 text-lg'>Securely manage your passwords with style.</p>
                </motion.div>

                {/* Input Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-8 rounded-3xl mb-12 border border-slate-700/50"
                >
                    <div className="flex flex-col gap-6">
                        <div className="relative group">
                            <input
                                value={form.site}
                                onChange={handleChange}
                                placeholder='Website URL'
                                className="w-full bg-slate-900/50 text-white border border-slate-700 hover:border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 rounded-xl px-5 py-4 outline-none transition-all placeholder-slate-500"
                                type="text" name='site'
                            />
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            <input
                                value={form.username}
                                onChange={handleChange}
                                placeholder='Username'
                                className="flex-1 bg-slate-900/50 text-white border border-slate-700 hover:border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 rounded-xl px-5 py-4 outline-none transition-all placeholder-slate-500"
                                type="text" name='username'
                            />

                            <div className="relative flex-1">
                                <input
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder='Password'
                                    className="w-full bg-slate-900/50 text-white border border-slate-700 hover:border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 rounded-xl px-5 py-4 outline-none transition-all placeholder-slate-500"
                                    type={showPassword ? "text" : "password"}
                                    name='password'
                                />
                                <button
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-400 transition-colors p-1'
                                >
                                    {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={savePassword}
                            className='w-full md:w-auto self-end bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-4 px-10 rounded-xl shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 transition-all'
                        >
                            {form._id ? <FaSave /> : <FaPlus />}
                            {form._id ? "Update Password" : "Save Password"}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Password List */}
                <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className='text-3xl font-bold text-white'>Your Passwords</h2>
                        <div className='relative'>
                            <FaSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className='pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-white focus:border-green-500 outline-none'
                            />
                        </div>
                    </div>

                    {filteredPasswords.length === 0 && (
                        <div className='text-slate-400 text-center py-20 bg-slate-900/30 rounded-3xl border border-slate-800 border-dashed'>
                            <p className='text-xl'>No passwords found</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4">
                        <AnimatePresence>
                            {filteredPasswords.map((item) => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="glass-card p-6 rounded-2xl border border-slate-700/50 hover:border-green-500/30 transition-all group"
                                >
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-1">
                                                <div className="bg-green-500/10 p-2 rounded-lg text-green-400">
                                                    <a href={item.site} target='_blank' rel="noreferrer" className="font-semibold hover:underline truncate block max-w-[200px] md:max-w-xs">{item.site}</a>
                                                </div>
                                                <button onClick={() => copyText(item.site)} className="text-slate-500 hover:text-white transition-colors"><FaCopy /></button>
                                            </div>
                                            <div className="flex items-center gap-6 text-sm text-slate-400">
                                                <span className="flex items-center gap-2">
                                                    User: <span className="text-white select-all">{item.username}</span>
                                                    <button onClick={() => copyText(item.username)} className="text-slate-500 hover:text-white transition-colors"><FaCopy size={12} /></button>
                                                </span>
                                                <span className="flex items-center gap-2">
                                                    Pass: <span className="text-white font-mono tracking-widest text-xs">{"•".repeat(Math.min(item.password.length, 10))}</span>
                                                    <button onClick={() => copyText(item.password)} className="text-slate-500 hover:text-white transition-colors"><FaCopy size={12} /></button>
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 w-full md:w-auto">
                                            <button
                                                onClick={() => editPassword(item._id)}
                                                className="flex-1 md:flex-none bg-slate-700/50 hover:bg-green-600/20 hover:text-green-400 text-white p-3 rounded-lg transition-all"
                                                title="Edit"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                onClick={() => deletePassword(item._id)}
                                                className="flex-1 md:flex-none bg-slate-700/50 hover:bg-red-500/20 hover:text-red-400 text-white p-3 rounded-lg transition-all"
                                                title="Delete"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Manager

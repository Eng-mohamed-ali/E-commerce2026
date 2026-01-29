import Password from "../component/pwd";




function Login() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-transperent md:bg-white rounded-lg md:shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-800">Login to Your Account</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">Password</label>
                        <Password />
                    </div>
                    <button type="submit" className="w-full px-4 py-2 text-white bg-[#FF6A00] rounded hover:bg-[#e65c00]">Login</button>
                </form>
            </div>
        </div>
    )
}


export default Login;
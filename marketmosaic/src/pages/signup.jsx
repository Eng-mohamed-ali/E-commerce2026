

// focus:ring-2 focus:ring-blue-500

import Password from "../component/pwd";

function Auth_icons() {
    return (
        <div className="flex">
            
        </div>
    )
}


function Signup() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-transperent md:bg-white rounded-lg md:shadow-md" >
                <div>
                    <h2 className="font-bold text-center">Welcome To MarketMosaic</h2>
                    <p className="text-center text-gray-800">setup your account and enjoy it</p>
                </div>
                <form className="space-y-4">
                    <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                    <input className="w-full px-3 py-2 border rounded focus:outline-none" id="email" type="email" placeholder="example@gmail.com" />
                    <label htmlFor="username" className="block mb-1 text-sm font-medium text-gray-700">Username</label>
                    <input className="w-full px-3 py-2 border rounded focus:outline-none" id="username" type="text" placeholder="john dule" />
                    <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">Password</label>
                    <Password />
                    <div>

                    </div>
                    <button className="w-full px-4 py-2 text-white bg-[#FF6A00] rounded-lg hover:bg-[#e65c00]" type="button">Signup</button>
                </form>
                <p className="text-center">already have an account <span className="text-blue-500"><a href="http://">Login</a></span></p>
            </div>
        </div>
    )
}

export default Signup;
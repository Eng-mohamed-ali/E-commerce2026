import { Eye, EyeOff } from "lucide-react"
import { useState } from "react";


function Password() {
    const [showPassword, SetShowPassword] = useState(false)

    return (
        <div className="relative w-full">
            <input className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-1"
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="********"
            />
            <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => SetShowPassword(!showPassword)}>
                {showPassword ? <EyeOff /> : <Eye />}
            </button>
        </div>
    )
}



export default Password;

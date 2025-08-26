import { signIn } from 'next-auth/react';
import { redirect } from 'next/navigation';
import React from 'react'
import { FcGoogle } from "react-icons/fc"


export default function SocialLogin() {

    const handleSocialLogin = async (providerName) => {

        console.log('social login', providerName);
        const result = await signIn(providerName, { redirect: false })
    }
    console.log(result);


    return (
        <div className="flex flex-col items-center gap-4 mt-6">

            {/* Google Login */}
            <button onClick={handleSocialLogin('google')}
                className="flex items-center justify-center gap-2 border w-full max-w-sm px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition"
            >
                <FcGoogle size={24} />
                <span className="text-gray-700 font-medium">Continue with Google</span>
            </button>

        </div>
    )
}

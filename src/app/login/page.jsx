'use client'
import React from "react";
import Image from "next/image";
import { signIn } from "next-auth/react"
import { useRouter } from "next/router";
import toast from "react-hot-toast";


export default function LogInPage() {

  const handleSubmit = async (e) => {
    const router = useRouter()
    e.preventDefault()
    const form = e.target;
    const email = form.email.value
    const password = form.password.value

    try {

      const response = await signIn('credentials', {
        email,
        password,
        callbackUrl: '/',
        redirect: false
      })

      if (response.ok) {
        toast.success('Successful')
        router.push('/')
        form.reset()
      } else {
        toast.error('Authentication failed')
      }

    } catch (error) {
      console.log(error);
      toast.error('Authentication failed')


    }



  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        {/* Logo / Image */}
        <div className="flex justify-center mb-6">
          <Image
            src={"/assets/images/login/login.svg"}
            width={100}
            height={100}
            alt="Login"
          />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Log In
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Log In
          </button>

        </form>

        {/* Extra Links */}
        <p className="text-sm text-gray-600 text-center mt-4">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

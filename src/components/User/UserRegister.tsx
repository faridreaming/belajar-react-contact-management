import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { alertError, alertSuccess } from '../../lib/alert'
import { userRegister } from '../../lib/api/user-api'

interface RegisterForm {
  username: string
  name: string
  password: string
  confirmPassword: string
}

export default function UserRegister() {
  const [formData, setFormData] = useState<RegisterForm>({
    username: '',
    name: '',
    password: '',
    confirmPassword: '',
  })
  const navigate = useNavigate()

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault()

    const { username, name, password, confirmPassword } = formData

    if (password !== confirmPassword) {
      await alertError("Passwords don't match!")
      return
    }

    try {
      const responseJson = await userRegister({ username, name, password })
      console.log(responseJson)
      alertSuccess('User created successfully!')
      navigate('/login')
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occured!'
      await alertError(errorMessage)
    }
  }

  return (
    <div className="animate-fade-in bg-gray-800 bg-opacity-80 p-8 rounded-xl shadow-custom border border-gray-700 backdrop-blur-sm w-full max-w-md">
      <div className="text-center mb-8">
        <div className="inline-block p-3 bg-gradient rounded-full mb-4">
          <i className="fas fa-user-plus text-3xl text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white">Contact Management</h1>
        <p className="text-gray-300 mt-2">Create a new account</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            className="block text-gray-300 text-sm font-medium mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-user text-gray-500" />
            </div>
            <input
              className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              id="username"
              name="username"
              placeholder="Choose a username"
              required
              type="text"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-300 text-sm font-medium mb-2"
            htmlFor="name"
          >
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-id-card text-gray-500" />
            </div>
            <input
              className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              id="name"
              name="name"
              placeholder="Enter your full name"
              required
              type="text"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-300 text-sm font-medium mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-lock text-gray-500" />
            </div>
            <input
              className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              id="password"
              name="password"
              placeholder="Create a password"
              required
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="mb-6">
          <label
            className="block text-gray-300 text-sm font-medium mb-2"
            htmlFor="confirm_password"
          >
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-check-double text-gray-500" />
            </div>
            <input
              className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              required
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="mb-6">
          <button
            className="w-full bg-gradient text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5"
            type="submit"
          >
            <i className="fas fa-user-plus mr-2" /> Register
          </button>
        </div>
        <div className="text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
            to="/login"
          >
            Sign in
          </Link>
        </div>
      </form>
    </div>
  )
}

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiClient } from '../lib/api'

const Login = ({ onAuth }) => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await apiClient.post('/auth/login', form)
      if (res?.data?.token) {
        onAuth?.(res.data.token)
        return
      }
      setError('Could not log in. Please try again.')
    } catch (err) {
      const message = err?.response?.data?.error || 'Login failed. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-[#0d0d0d] px-4 text-white'>
      <div className='w-full max-w-md rounded-2xl border border-gray-800 bg-[#131313] p-8 shadow-2xl'>
        <div className='mb-6 flex items-center justify-between'>
          <h1 className='text-2xl font-semibold'>Welcome back</h1>
          <button
            type='button'
            onClick={() => navigate('/')}
            className='text-sm text-gray-400 hover:text-white'
          >
            Back to chat
          </button>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='flex flex-col gap-2'>
            <label className='text-sm text-gray-300' htmlFor='email'>Email</label>
            <input
              id='email'
              name='email'
              type='email'
              className='w-full rounded-lg border border-gray-700 bg-transparent px-3 py-2 text-white outline-none focus:border-green-500'
              placeholder='you@example.com'
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label className='text-sm text-gray-300' htmlFor='password'>Password</label>
            <input
              id='password'
              name='password'
              type='password'
              className='w-full rounded-lg border border-gray-700 bg-transparent px-3 py-2 text-white outline-none focus:border-green-500'
              placeholder='••••••••'
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <p className='rounded-lg border border-red-900 bg-red-950 px-3 py-2 text-sm text-red-300'>{error}</p>
          )}

          <button
            type='submit'
            disabled={loading}
            className='flex w-full items-center justify-center rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70'
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className='mt-6 text-center text-sm text-gray-400'>
          New here? <Link to='/signup' className='text-green-400 hover:text-green-300'>Create an account</Link>
        </p>
      </div>
    </div>
  )
}

export default Login

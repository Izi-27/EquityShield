'use client'

import { useState } from 'react'

interface GrantIssuerProps {}

export default function GrantIssuer({}: GrantIssuerProps) {
  const [formData, setFormData] = useState({
    employeeAddress: '',
    optionsCount: '',
    strikePrice: '',
    vestingPeriod: '4', // years
    cliffPeriod: '1', // year
  })
  const [isIssuing, setIsIssuing] = useState(false)
  const [issuedGrants, setIssuedGrants] = useState<any[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const issueGrant = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsIssuing(true)

    try {
      // Simulate grant issuance
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Mock encrypted grant data
      const mockGrant = {
        id: `grant_${Date.now()}`,
        employeeAddress: formData.employeeAddress,
        encryptedData: '0x8f3a...b2c9', // Mock encrypted data
        optionsCount: parseInt(formData.optionsCount),
        strikePrice: parseFloat(formData.strikePrice),
        vestingPeriod: parseInt(formData.vestingPeriod),
        cliffPeriod: parseInt(formData.cliffPeriod),
        timestamp: new Date().toISOString(),
        transactionId: `tx_${Math.random().toString(36).substr(2, 9)}`
      }

      setIssuedGrants(prev => [mockGrant, ...prev])
      
      // Reset form
      setFormData({
        employeeAddress: '',
        optionsCount: '',
        strikePrice: '',
        vestingPeriod: '4',
        cliffPeriod: '1',
      })

      alert('Grant issued successfully! The data is encrypted and stored privately on-chain.')
    } catch (error) {
      console.error('Failed to issue grant:', error)
      alert('Failed to issue grant. Please try again.')
    } finally {
      setIsIssuing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Issue New Grant</h2>
        
        <form onSubmit={issueGrant} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee Aleo Address
            </label>
            <input
              type="text"
              name="employeeAddress"
              value={formData.employeeAddress}
              onChange={handleInputChange}
              placeholder="aleo1..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Options
              </label>
              <input
                type="number"
                name="optionsCount"
                value={formData.optionsCount}
                onChange={handleInputChange}
                placeholder="10000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Strike Price ($)
              </label>
              <input
                type="number"
                name="strikePrice"
                value={formData.strikePrice}
                onChange={handleInputChange}
                placeholder="1.00"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vesting Period (Years)
              </label>
              <select
                name="vestingPeriod"
                value={formData.vestingPeriod}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
                <option value="3">3 Years</option>
                <option value="4">4 Years</option>
                <option value="5">5 Years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cliff Period (Years)
              </label>
              <select
                name="cliffPeriod"
                value={formData.cliffPeriod}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="0">No Cliff</option>
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
              </select>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-md">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">Privacy Notice</h4>
            <p className="text-sm text-blue-700">
              This grant will be encrypted and stored privately on the Aleo blockchain. 
              Only the employee can decrypt and view their grant details using their private key.
            </p>
          </div>

          <button
            type="submit"
            disabled={isIssuing}
            className="w-full btn-primary"
          >
            {isIssuing ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Issuing Grant...
              </span>
            ) : (
              'Issue Private Grant'
            )}
          </button>
        </form>
      </div>

      {issuedGrants.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Issued Grants</h3>
          <div className="space-y-3">
            {issuedGrants.map((grant) => (
              <div key={grant.id} className="border border-gray-200 rounded-md p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">
                      {grant.optionsCount.toLocaleString()} options @ ${grant.strikePrice}
                    </p>
                    <p className="text-sm text-gray-600">
                      Employee: {grant.employeeAddress.slice(0, 10)}...{grant.employeeAddress.slice(-6)}
                    </p>
                    <p className="text-sm text-gray-600">
                      Vesting: {grant.vestingPeriod} years with {grant.cliffPeriod} year cliff
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Encrypted Data:</p>
                    <p className="text-xs font-mono text-gray-600">{grant.encryptedData}</p>
                    <p className="text-xs text-gray-500 mt-1">TX: {grant.transactionId}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

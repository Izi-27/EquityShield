'use client'

import { useState } from 'react'

interface GrantViewerProps {}

export default function GrantViewer({}: GrantViewerProps) {
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [grants, setGrants] = useState<any[]>([])

  const loadGrants = async () => {
    setIsDecrypting(true)
    
    try {
      // Simulate loading and decrypting grants
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock decrypted grants
      const mockGrants = [
        {
          id: 'grant_001',
          optionsCount: 10000,
          strikePrice: 1.00,
          issueDate: '2024-01-15',
          vestingPeriod: 4,
          cliffPeriod: 1,
          vestedAmount: 2500,
          unvestedAmount: 7500,
          currentValue: 2.50,
          totalValue: 25000,
        },
        {
          id: 'grant_002', 
          optionsCount: 5000,
          strikePrice: 0.50,
          issueDate: '2023-06-01',
          vestingPeriod: 4,
          cliffPeriod: 1,
          vestedAmount: 3750,
          unvestedAmount: 1250,
          currentValue: 2.50,
          totalValue: 12500,
        }
      ]
      
      setGrants(mockGrants)
    } catch (error) {
      console.error('Failed to load grants:', error)
      alert('Failed to load grants. Please try again.')
    } finally {
      setIsDecrypting(false)
    }
  }

  const calculateVestingProgress = (vestedAmount: number, totalOptions: number) => {
    return (vestedAmount / totalOptions) * 100
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Stock Options</h2>
          <button
            onClick={loadGrants}
            disabled={isDecrypting}
            className="btn-primary"
          >
            {isDecrypting ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Decrypting...
              </span>
            ) : (
              'Load My Grants'
            )}
          </button>
        </div>

        {grants.length === 0 && !isDecrypting && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔐</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Grants Loaded</h3>
            <p className="text-gray-600 mb-6">
              Your grants are encrypted and stored privately on the Aleo blockchain.
              Click "Load My Grants" to decrypt and view them using your private key.
            </p>
            <div className="bg-blue-50 p-4 rounded-md max-w-md mx-auto">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">Privacy Protected</h4>
              <p className="text-sm text-blue-700">
                Only you can decrypt and view your grant details. Even the company cannot see your grants after issuance.
              </p>
            </div>
          </div>
        )}

        {grants.length > 0 && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-green-600 font-medium">Total Options</p>
                <p className="text-2xl font-bold text-green-900">
                  {grants.reduce((sum, grant) => sum + grant.optionsCount, 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-600 font-medium">Vested Options</p>
                <p className="text-2xl font-bold text-blue-900">
                  {grants.reduce((sum, grant) => sum + grant.vestedAmount, 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-600 font-medium">Total Value</p>
                <p className="text-2xl font-bold text-purple-900">
                  ${grants.reduce((sum, grant) => sum + grant.totalValue, 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Individual Grants */}
            <div className="space-y-4">
              {grants.map((grant) => (
                <div key={grant.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Grant #{grant.id.slice(-3)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Issued: {new Date(grant.issueDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Current Value</p>
                      <p className="text-xl font-bold text-gray-900">
                        ${grant.totalValue.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Total Options</p>
                      <p className="font-semibold">{grant.optionsCount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Strike Price</p>
                      <p className="font-semibold">${grant.strikePrice}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Current Price</p>
                      <p className="font-semibold">${grant.currentValue}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Vesting</p>
                      <p className="font-semibold">{grant.vestingPeriod} years</p>
                    </div>
                  </div>

                  {/* Vesting Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Vesting Progress</span>
                      <span className="font-medium">
                        {grant.vestedAmount.toLocaleString()} / {grant.optionsCount.toLocaleString()} options
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-600 h-3 rounded-full transition-all duration-300"
                        style={{
                          width: `${calculateVestingProgress(grant.vestedAmount, grant.optionsCount)}%`
                        }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {calculateVestingProgress(grant.vestedAmount, grant.optionsCount).toFixed(1)}% vested
                    </p>
                  </div>

                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-gray-600">
                        Vested: {grant.vestedAmount.toLocaleString()} options
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                      <span className="text-gray-600">
                        Unvested: {grant.unvestedAmount.toLocaleString()} options
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Privacy Notice */}
            <div className="bg-green-50 p-4 rounded-md">
              <h4 className="text-sm font-semibold text-green-900 mb-2">✅ Privacy Verified</h4>
              <p className="text-sm text-green-700">
                This data was decrypted locally in your browser using your private key. 
                No one else can see your grant details, not even the company that issued them.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

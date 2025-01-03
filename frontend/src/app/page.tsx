'use client'

import { useState } from 'react'
import WalletConnect from '@/components/WalletConnect'
import GrantIssuer from '@/components/GrantIssuer'
import GrantViewer from '@/components/GrantViewer'

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false)
  const [userRole, setUserRole] = useState<'company' | 'employee' | null>(null)
  const [currentView, setCurrentView] = useState<'issuer' | 'viewer'>('issuer')

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            EquityShield
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Private Employee Stock Option Platform on Aleo
          </p>
          <p className="text-sm text-gray-500">
            Privacy-first equity management with zero-knowledge proofs
          </p>
        </header>

        {/* Wallet Connection */}
        <div className="flex justify-center mb-8">
          <WalletConnect 
            onConnect={() => setWalletConnected(true)}
            onDisconnect={() => {
              setWalletConnected(false)
              setUserRole(null)
            }}
          />
        </div>

        {walletConnected && (
          <>
            {/* Role Selection */}
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-sm text-gray-600 mb-3">Select your role:</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setUserRole('company')
                      setCurrentView('issuer')
                    }}
                    className={`px-4 py-2 rounded-md transition-colors ${
                      userRole === 'company'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Company HR
                  </button>
                  <button
                    onClick={() => {
                      setUserRole('employee')
                      setCurrentView('viewer')
                    }}
                    className={`px-4 py-2 rounded-md transition-colors ${
                      userRole === 'employee'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Employee
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto">
              {userRole === 'company' && currentView === 'issuer' && (
                <GrantIssuer />
              )}
              
              {userRole === 'employee' && currentView === 'viewer' && (
                <GrantViewer />
              )}
            </div>
          </>
        )}

        {/* Features Section */}
        {!walletConnected && (
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="card text-center">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-lg font-semibold mb-2">Private Grants</h3>
              <p className="text-gray-600 text-sm">
                All grant data is encrypted on-chain. Only the intended recipient can decrypt and view their grants.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-3xl mb-4">👁️</div>
              <h3 className="text-lg font-semibold mb-2">Selective Disclosure</h3>
              <p className="text-gray-600 text-sm">
                Employees see only their own grants. Auditors get zero-knowledge proofs without seeing sensitive data.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold mb-2">Aleo Blockchain</h3>
              <p className="text-gray-600 text-sm">
                Built on Aleo for programmable privacy. Smart contracts with built-in confidentiality.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

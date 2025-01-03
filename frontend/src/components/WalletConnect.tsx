'use client'

import { useState } from 'react'

interface WalletConnectProps {
  onConnect: () => void
  onDisconnect: () => void
}

export default function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  const connectWallet = async () => {
    setIsConnecting(true)
    
    try {
      // Simulate wallet connection
      // In real implementation, this would connect to Aleo wallet
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock wallet address
      const mockAddress = 'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc'
      setWalletAddress(mockAddress)
      setIsConnected(true)
      onConnect()
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setWalletAddress(null)
    setIsConnected(false)
    onDisconnect()
  }

  if (isConnected && walletAddress) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div>
              <p className="text-sm text-gray-600">Connected</p>
              <p className="text-xs font-mono text-gray-800">
                {walletAddress.slice(0, 10)}...{walletAddress.slice(-6)}
              </p>
            </div>
          </div>
          <button
            onClick={disconnectWallet}
            className="btn-secondary text-sm"
          >
            Disconnect
          </button>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={connectWallet}
      disabled={isConnecting}
      className="btn-primary"
    >
      {isConnecting ? (
        <span className="flex items-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Connecting...
        </span>
      ) : (
        'Connect Aleo Wallet'
      )}
    </button>
  )
}

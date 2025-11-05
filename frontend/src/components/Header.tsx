import React from 'react'
import { useAuth } from '../context/AuthContext'
import { LogOut, User } from 'lucide-react'

const Header: React.FC = () => {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  if (!user) return null

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img 
            src="/ADS main logo.png" 
            alt="ADS Management Logo" 
            className="h-10 w-auto"
          />
          <div>
            <h1 className="text-lg font-bold text-gray-800">KYC & AML Platform</h1>
            <p className="text-sm text-gray-600">ADS Management Tax Consultancy LLC</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3 px-4 py-2 bg-gray-50 rounded-lg">
            <div className="p-2 bg-teal-100 rounded-full">
              <User className="h-4 w-4 text-teal-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800">
                {user.user_metadata?.full_name || user.email}
              </div>
              <div className="text-xs text-gray-500">{user.email}</div>
            </div>
          </div>
          
          <button
            onClick={handleSignOut}
            className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header
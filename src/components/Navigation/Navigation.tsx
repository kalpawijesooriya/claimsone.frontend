import { useState } from 'react'
import { View, Text } from 'react-native-web'
import { useAuth } from '../../contexts/AuthContext'
import { styles } from './Navigation.styles'
import NavigationHome from './NavigationHome'
import NavigationJobs from './NavigationJobs'
import NavigationAdministration from './NavigationAdministration'
import NavigationProfile from './NavigationProfile'

interface NavigationProps {
  logoUrl?: string
}

function Navigation({ logoUrl }: NavigationProps) {
  const { user, logout } = useAuth()
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown)
  }

  const closeDropdown = () => {
    setActiveDropdown(null)
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <View style={styles.navbar}>
      {/* Top Row - Logo and User Info */}
      <View style={styles.topRow}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          {logoUrl ? (
            <img src={logoUrl} style={styles.logo as React.CSSProperties} alt="Logo" />
          ) : (
            <Text style={styles.logoText}>ClaimsOne</Text>
          )}
        </View>

        {/* User Info */}
        <View style={styles.userSection}>
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>
              {getGreeting()} {user?.username || 'User'}
            </Text>
            <Text style={styles.userRole}>
              Logged in as {Array.isArray(user?.role) ? user?.role[0] : user?.role || 'User'}
            </Text>
             <Text style={styles.logoutText} onPress={logout}>Log Off</Text>
          </View>
        </View>
      </View>

      {/* Bottom Row - Navigation Links */}
      <View style={styles.navContent}>
        <View style={styles.navLinks}>
          <NavigationHome />
          
          <NavigationJobs 
            isActive={activeDropdown === 'jobs'}
            onToggle={() => toggleDropdown('jobs')}
            onClose={closeDropdown}
          />
          
          <NavigationAdministration 
            isActive={activeDropdown === 'admin'}
            onToggle={() => toggleDropdown('admin')}
            onClose={closeDropdown}
          />
          
          <NavigationProfile 
            isActive={activeDropdown === 'profile'}
            onToggle={() => toggleDropdown('profile')}
            onClose={closeDropdown}
          />
        </View>
      </View>
    </View>
  )
}

export default Navigation

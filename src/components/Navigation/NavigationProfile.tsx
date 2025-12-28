import { View, Text, TouchableOpacity } from 'react-native-web'
import { styles } from './Navigation.styles'

interface DropdownItem {
  label: string
  onClick?: () => void
}

interface NavigationProfileProps {
  isActive: boolean
  onToggle: () => void
  onClose: () => void
}

function NavigationProfile({ isActive, onToggle, onClose }: NavigationProfileProps) {
  const profileMenuItems: DropdownItem[] = [
    { label: 'My Profile', onClick: () => console.log('My Profile') },
    { label: 'Account Settings', onClick: () => console.log('Account Settings') },
    { label: 'Change Password', onClick: () => console.log('Change Password') },
    { label: 'Preferences', onClick: () => console.log('Preferences') },
  ]

  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity style={styles.navItem} onPress={onToggle}>
        <Text style={styles.navLinkText}>Profile</Text>
        <View style={[styles.caret, isActive && styles.caretUp]} />
      </TouchableOpacity>
      {isActive && (
        <View style={styles.dropdownMenu}>
          {profileMenuItems.map((item, index) => (
            <div
              key={index}
              style={{
                padding: '12px 16px',
                cursor: 'pointer',
                transition: 'background-color 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgb(255, 153, 0)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
              onClick={() => {
                item.onClick?.()
                onClose()
              }}
            >
              <Text style={styles.dropdownText}>{item.label}</Text>
            </div>
          ))}
        </View>
      )}
    </View>
  )
}

export default NavigationProfile

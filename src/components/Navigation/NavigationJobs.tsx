import { View, Text, TouchableOpacity } from 'react-native-web'
import { styles } from './Navigation.styles'

interface DropdownItem {
  label: string
  onClick?: () => void
}

interface NavigationJobsProps {
  isActive: boolean
  onToggle: () => void
  onClose: () => void
}

function NavigationJobs({ isActive, onToggle, onClose }: NavigationJobsProps) {
  const jobsMenuItems: DropdownItem[] = [
    { label: 'All Jobs', onClick: () => console.log('All Jobs') },
    { label: 'Create New Job', onClick: () => console.log('Create New Job') },
    { label: 'My Jobs', onClick: () => console.log('My Jobs') },
    { label: 'Job Templates', onClick: () => console.log('Job Templates') },
  ]

  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity style={styles.navItem} onPress={onToggle}>
        <Text style={styles.navLinkText}>Jobs</Text>
        <View style={[styles.caret, isActive && styles.caretUp]} />
      </TouchableOpacity>
      {isActive && (
        <View style={styles.dropdownMenu}>
          {jobsMenuItems.map((item, index) => (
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

export default NavigationJobs

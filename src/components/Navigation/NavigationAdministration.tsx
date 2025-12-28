import { useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native-web'
import { useNavigate } from 'react-router-dom'
import { styles } from './Navigation.styles'

interface DropdownItem {
  label: string
  path?: string
  hasSubmenu?: boolean
  submenuItems?: DropdownItem[]
}

interface NavigationAdministrationProps {
  isActive: boolean
  onToggle: () => void
  onClose: () => void
}

function NavigationAdministration({ isActive, onToggle, onClose }: NavigationAdministrationProps) {
  const navigate = useNavigate()
  const [hoveredSubmenu, setHoveredSubmenu] = useState<string | null>(null)

  const handleNavigate = (path: string) => {
    navigate(path)
    onClose()
  }

  const adminMenuItems: DropdownItem[] = [
    { label: 'Region Management', path: '/admin/region-management' },
    { label: 'Branch Management', path: '/admin/branch-management' },
    { label: 'User Management', path: '/admin/user-management' },
    { label: 'App Management', path: '/admin/app-management' },
    { label: 'Access Log', path: '/admin/access-log' },
    { label: 'Unlock Users', path: '/admin/unlock-users' },
    { 
      label: 'Reports', 
      hasSubmenu: true,
      submenuItems: [
        { label: 'Ratio of Onsite Estimation', path: '/admin/reports/ratio-onsite-estimation' },
        { label: 'Missing Images Report', path: '/admin/reports/missing-images' },
        { label: 'Outstanding SA Report', path: '/admin/reports/outstanding-sa' },
        { label: 'Photo Availability Report', path: '/admin/reports/photo-availability' },
        { label: 'Site Visit Monitoring Report', path: '/admin/reports/site-visit-monitoring' },
        { label: 'Investigation Monitoring Report', path: '/admin/reports/investigation-monitoring' },
        { label: 'ARI PhotoAvailability Report', path: '/admin/reports/ari-photo-availability' },    
    ]
    },
  ]

  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity style={styles.navItem} onPress={onToggle}>
        <Text style={styles.navLinkText}>Administration</Text>
        <View style={[styles.caret, isActive && styles.caretUp]} />
      </TouchableOpacity>
      {isActive && (
        <View style={styles.dropdownMenu}>
          {adminMenuItems.map((item, index) => (
            <View
              key={index}
              style={styles.submenuContainer}
              onMouseEnter={() => item.hasSubmenu && setHoveredSubmenu(item.label)}
              onMouseLeave={() => setHoveredSubmenu(null)}
            >
              <div
                style={{
                  padding: '12px 16px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'background-color 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgb(255, 153, 0)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
                onClick={() => {
                  if (!item.hasSubmenu && item.path) {
                    handleNavigate(item.path)
                  }
                }}
              >
                <Text style={styles.dropdownText}>{item.label}</Text>
                {item.hasSubmenu && (
                  <Text style={styles.submenuArrow}>▶</Text>
                )}
              </div>
              {item.hasSubmenu && hoveredSubmenu === item.label && (
                <View style={styles.submenu}>
                  {item.submenuItems?.map((subItem, subIndex) => (
                    <div
                      key={subIndex}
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
                        if (subItem.path) {
                          handleNavigate(subItem.path)
                        }
                      }}
                    >
                      <Text style={styles.dropdownText}>{subItem.label}</Text>
                    </div>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  )
}

export default NavigationAdministration

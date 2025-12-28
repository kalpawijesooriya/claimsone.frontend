import { View, Text } from 'react-native-web'
import { styles } from './RegionManagement.styles'

function RegionManagement() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Region Management</Text>
      <Text style={styles.description}>
        Manage regions, territories, and geographical divisions
      </Text>
    </View>
  )
}

export default RegionManagement

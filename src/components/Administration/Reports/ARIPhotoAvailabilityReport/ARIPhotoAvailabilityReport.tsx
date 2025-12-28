import { View, Text } from 'react-native-web'
import { styles } from './ARIPhotoAvailabilityReport.styles'

function ARIPhotoAvailabilityReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ARI Photo Availability Report</Text>
      <Text style={styles.description}>
        View ARI-specific photo availability reports and analytics
      </Text>
    </View>
  )
}

export default ARIPhotoAvailabilityReport

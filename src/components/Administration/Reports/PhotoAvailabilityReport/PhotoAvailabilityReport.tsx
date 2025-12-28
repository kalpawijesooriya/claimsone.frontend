import { View, Text } from 'react-native-web'
import { styles } from './PhotoAvailabilityReport.styles'

function PhotoAvailabilityReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photo Availability Report</Text>
      <Text style={styles.description}>
        View photo availability statistics and reports
      </Text>
    </View>
  )
}

export default PhotoAvailabilityReport

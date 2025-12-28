import { View, Text } from 'react-native-web'
import { styles } from './InvestigationMonitoringReport.styles'

function InvestigationMonitoringReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Investigation Monitoring Report</Text>
      <Text style={styles.description}>
        Monitor and track investigation activities and progress
      </Text>
    </View>
  )
}

export default InvestigationMonitoringReport

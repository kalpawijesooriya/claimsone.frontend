import { View, Text } from 'react-native-web'
import { styles } from './SiteVisitMonitoringReport.styles'

function SiteVisitMonitoringReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Site Visit Monitoring Report</Text>
      <Text style={styles.description}>
        Monitor and track site visit activities
      </Text>
    </View>
  )
}

export default SiteVisitMonitoringReport

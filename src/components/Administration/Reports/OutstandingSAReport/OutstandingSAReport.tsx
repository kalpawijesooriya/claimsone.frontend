import { View, Text } from 'react-native-web'
import { styles } from './OutstandingSAReport.styles'

function OutstandingSAReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Outstanding SA Report</Text>
      <Text style={styles.description}>
        View outstanding service agreement reports
      </Text>
    </View>
  )
}

export default OutstandingSAReport

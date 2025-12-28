import { View, Text } from 'react-native-web'
import { styles } from './AccessLog.styles'

function AccessLog() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Access Log</Text>
      <Text style={styles.description}>
        View and monitor system access logs and user activity history
      </Text>
    </View>
  )
}

export default AccessLog

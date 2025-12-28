import { View, Text } from 'react-native-web'
import { styles } from './UnlockUsers.styles'

function UnlockUsers() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unlock Users</Text>
      <Text style={styles.description}>
        Unlock locked user accounts and manage account security
      </Text>
    </View>
  )
}

export default UnlockUsers

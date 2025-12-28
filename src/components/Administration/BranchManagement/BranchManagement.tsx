import { View, Text } from 'react-native-web'
import { styles } from './BranchManagement.styles'

function BranchManagement() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Branch Management</Text>
      <Text style={styles.description}>
        Manage branches, offices, and organizational units
      </Text>
    </View>
  )
}

export default BranchManagement

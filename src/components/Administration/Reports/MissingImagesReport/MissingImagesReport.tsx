import { View, Text } from 'react-native-web'
import { styles } from './MissingImagesReport.styles'

function MissingImagesReport() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Missing Images Report</Text>
      <Text style={styles.description}>
        View reports of missing images in claims
      </Text>
    </View>
  )
}

export default MissingImagesReport

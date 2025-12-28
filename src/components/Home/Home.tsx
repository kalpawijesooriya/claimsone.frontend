import { View, Text } from 'react-native-web'
import { useAuth } from '../../contexts/AuthContext'
import { styles } from './Home.styles'

function Home() {
  const { user } = useAuth()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ClaimsOne</Text>
      <Text style={styles.subtitle}>Hello, {user?.username || 'User'}!</Text>
      <Text style={styles.description}>
        Select a menu option from the navigation bar to get started.
      </Text>
    </View>
  )
}

export default Home

import { View } from 'react-native-web'
import { Outlet } from 'react-router-dom'
import Navigation from '../Navigation'
import { styles } from './Layout.styles'
import logo from '../../assets/images/logo.png'

function Layout() {
  return (
    <View style={styles.appMainContainer}>
      <View style={styles.container}>
        <Navigation logoUrl={logo} />
        <View style={styles.content}>
          <Outlet />
        </View>
      </View>
    </View>
  )
}

export default Layout

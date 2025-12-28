import { TouchableOpacity } from 'react-native-web'
import { useNavigate } from 'react-router-dom'
import { styles } from './Navigation.styles'
import home from '../../assets/images/home.svg'

function NavigationHome() {
  const navigate = useNavigate()

  return (
    <TouchableOpacity style={styles.navItem} onPress={() => navigate('/')}>
      <img src={home} style={styles.navIcon as React.CSSProperties} alt="Home" />
    </TouchableOpacity>
  )
}

export default NavigationHome

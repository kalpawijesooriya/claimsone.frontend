declare module 'react-native-web' {
  import * as React from 'react'
  
  export interface ViewStyle {
    [key: string]: any
  }
  
  export interface TextStyle extends ViewStyle {}
  
  export interface ViewProps {
    style?: ViewStyle | ViewStyle[]
    children?: React.ReactNode
    [key: string]: any
  }
  
  export interface TextProps {
    style?: TextStyle | TextStyle[]
    children?: React.ReactNode
    [key: string]: any
  }
  
  export interface TextInputProps {
    style?: TextStyle | TextStyle[]
    value?: string
    onChangeText?: (text: string) => void
    placeholder?: string
    secureTextEntry?: boolean
    editable?: boolean
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
    [key: string]: any
  }
  
  export interface TouchableOpacityProps {
    style?: ViewStyle | ViewStyle[]
    onPress?: () => void
    disabled?: boolean
    children?: React.ReactNode
    [key: string]: any
  }
  
  export interface ActivityIndicatorProps {
    color?: string
    size?: 'small' | 'large' | number
    [key: string]: any
  }
  
  export interface ScrollViewProps {
    style?: ViewStyle | ViewStyle[]
    children?: React.ReactNode
    [key: string]: any
  }
  
  export const View: React.FC<ViewProps>
  export const Text: React.FC<TextProps>
  export const TextInput: React.FC<TextInputProps>
  export const TouchableOpacity: React.FC<TouchableOpacityProps>
  export const ActivityIndicator: React.FC<ActivityIndicatorProps>
  export const ScrollView: React.FC<ScrollViewProps>
  
  export const StyleSheet: {
    create<T>(styles: T): T
  }
}

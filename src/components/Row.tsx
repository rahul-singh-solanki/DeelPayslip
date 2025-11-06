import React from "react"
import { StyleSheet, View } from "react-native"
import type { StyleProp, ViewStyle } from "react-native"

type RowProps = React.PropsWithChildren<{style?: StyleProp<ViewStyle>}>

const Row: React.FC<RowProps> = ({ children, style }) => {
  return (
    <View style={[styles.container, style]}>{children}</View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
})

export default Row
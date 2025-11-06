import React, { memo } from "react"
import { StyleSheet, Text, TouchableOpacity } from "react-native"
import type { StyleProp, TextStyle, ViewStyle } from "react-native"
import { scale } from "react-native-size-matters"
import { Colors } from "theme/Colors"
import { ThemeStyle } from "theme/ThemeStyle"

type ButtonProps = {
  title: string
  style?: StyleProp<ViewStyle>
  textStyle?: StyleProp<TextStyle>
  onPress: () => void
}

const Button: React.FC<ButtonProps> = memo(({ title, style, textStyle, onPress }) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  )
})

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: scale(16),
    tintColor: Colors.text.primary,
    backgroundColor: Colors.button.primary,
    paddingVertical: scale(16),
  },
  buttonText: {
    ...ThemeStyle.h3semibold,
    color: Colors.text.default,
  }
})

export default Button
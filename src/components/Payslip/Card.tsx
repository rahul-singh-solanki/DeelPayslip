import React, { memo, useCallback } from "react"
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { images } from "assets/images"
import { Colors } from "theme/Colors"
import { formatDateRange } from "utils/Date"
import { StringConstants } from "utils/StringConstants"
import { ThemeStyle } from "theme/ThemeStyle"
import { scale } from "react-native-size-matters"

type CardProps = PaySlipModel & { onCardPressed: (id: number) => void }
const Card: React.FC<CardProps> = memo(({ id, amount, file, fromDate, toDate, onCardPressed }) => {
  const icon = file.endsWith('.pdf') ? images.pdfIcon : images.pngIcon

  const onPress = useCallback(() => {
    onCardPressed(id)
  }, [id, onCardPressed])

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.id}>{StringConstants.ID}: {id}</Text>
        <Text style={styles.id}>{StringConstants.CYCLE}: {formatDateRange(fromDate, toDate)}</Text>
        <Text style={styles.amountLabel}>{StringConstants.AMOUNT}:</Text>
        <Text style={styles.amount}>{StringConstants.CURRENCY_SYMBOL}{amount}</Text>
      </View>
      <Image source={icon} style={styles.fileIcon} />
    </TouchableOpacity>
  )
})


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.primary,
    borderRadius: scale(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: scale(16),
    marginHorizontal: scale(16),
    marginVertical: 8,
    shadowColor: Colors.shadow.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  id: {
    ...ThemeStyle.h3semibold,
    color: Colors.text.secondary,
    marginBottom: scale(4),
  },
  amountLabel: {
    ...ThemeStyle.h3semibold,
    marginTop: scale(4),
  },
  amount: {
    ...ThemeStyle.h2semibold,
    color: Colors.button.primary,
  },
  fileIcon: {
    width: 55,
    height: 80,
    alignSelf: 'center',
  }
})

export default Card
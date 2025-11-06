import React, { useCallback } from "react"
import { View, Text, StyleSheet, Image } from "react-native"

import Button from "components/Button"
import { useAppSelector } from "hooks/useAppSelector"
import { StackNavigationProp, StackScreen } from "types/RootStackParams"
import { StringConstants } from "utils/StringConstants"
import { scale } from "react-native-size-matters"
import { ThemeStyle } from "theme/ThemeStyle"
import { formatDate } from "utils/Date"
import Row from "components/Row"
import { Colors } from "theme/Colors"
import { images } from "assets/images"
import { useFileDownloader } from "hooks/fileDownloaderHook"

type PayslipDetailProps = {}
type PayslipDetailScreen = React.FC<PayslipDetailProps & StackNavigationProp<StackScreen.DETAILS>>

const PayslipDetail: PayslipDetailScreen = ({ route }) => {
  const { payslipId } = route.params
  const payslip = useAppSelector(state => state.compensationData.payslips.find(p => p.id === payslipId))
  const { downloadFile } = useFileDownloader()

  const onDownloadPressed = useCallback(() => {
    if (payslip) {
      downloadFile(payslip.file)
    }
  }, [payslip, downloadFile])

  if (!payslip) {
    return (
      <Text>{StringConstants.PAYSLIP_NOT_FOUND}</Text>
    )
  }
const icon = payslip.file.endsWith('.pdf') ? images.pdfIcon : images.pngIcon
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Row>
          <View>
            <Text style={styles.label}>{StringConstants.PAYSLIP_ID}</Text>
            <Text style={styles.label}>{StringConstants.AMOUNT}</Text>
            <Text style={styles.label}>{StringConstants.FROM_DATE}</Text>
            <Text style={styles.label}>{StringConstants.TO_DATE}</Text>
          </View>
          <View>
            <Text style={styles.label}>{payslip.id}</Text>
            <Text style={[styles.value, styles.amount]}>{StringConstants.CURRENCY_SYMBOL}{payslip.amount}</Text>
            <Text style={styles.value}>{formatDate(payslip.fromDate)}</Text>
            <Text style={styles.value}>{formatDate(payslip.toDate)}</Text>
          </View>
        </Row>
        <Text style={styles.label}>{StringConstants.FILE}</Text>
        <Image source={icon} style={styles.fileIcon} />
        <Text style={styles.fileText}>{payslip.file}</Text>
      </View>
      <Button title={StringConstants.DOWNLOAD_PAYSLIP} onPress={onDownloadPressed} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'space-between',
    padding: scale(16),
  },
  card: {
    flex: 1,
    padding: scale(16),
    backgroundColor: Colors.background.primary,
    shadowColor: Colors.shadow.primary,
    borderRadius: scale(16),
    marginBottom: scale(16),
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  label: {
    ...ThemeStyle.h2semibold,
    marginVertical: scale(8),
  },
  value: {
    ...ThemeStyle.h2semibold,
    marginVertical: scale(8),
    color: Colors.button.default,
  },
  date: {
    ...ThemeStyle.h2semibold,
    marginVertical: scale(8),
    color: Colors.button.default,
  },
  amount: {
    color: Colors.button.primary,
  },
  fileText: {
    fontSize: 9,
    alignSelf: 'center',
    marginTop: scale(8),
    width: 100,
    textAlign: 'center',
    fontStyle: 'italic',
    color: Colors.button.default,
  },
  fileIcon: {
    width: 100,
    height: 120,
    alignSelf: 'center',
  }
})

export default PayslipDetail
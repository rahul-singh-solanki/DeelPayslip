import React, { useCallback } from "react"
import { FlatList, ListRenderItem, StyleSheet, View } from "react-native"

import { useAppSelector } from "hooks/useAppSelector"
import Card from "components/Payslip/Card"
import { StackScreen, StackNavigationProp } from "types/RootStackParams"
import { Colors } from "theme/Colors"
import { KeyExtractor } from "utils/keyExtractor"

type HomeProps = {}
type HomeScreen = React.FC<HomeProps & StackNavigationProp<StackScreen.HOME>>

const Home: HomeScreen = ({ navigation }) => {
  const payslips = useAppSelector(state => state.compensationData.payslips)

  const onCardPressed = useCallback((id: number) => {
    navigation.push(StackScreen.DETAILS, { payslipId: id })
  }, [navigation])

  const renderItem: ListRenderItem<PaySlipModel> = useCallback(({ item }) => (
    <Card {...item} onCardPressed={onCardPressed} />
  ), [onCardPressed])

  return (
    <View style={styles.container}>
      <FlatList<PaySlipModel>
        data={payslips}
        keyExtractor={KeyExtractor}
        initialNumToRender={7}
        windowSize={5}
        renderItem={renderItem}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  }
})

export default Home
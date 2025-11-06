import React from "react"
import { Provider } from "react-redux"
import { GestureHandlerRootView } from "react-native-gesture-handler"

import Navigator from "./navigator"
import store from "./store"

function App() {
  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <Navigator />
      </Provider>
    </GestureHandlerRootView>
  )
}

export default App
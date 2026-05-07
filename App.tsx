import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Navigator from '@navigations/Navigator'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Navigator />
      </SafeAreaView>
    </SafeAreaProvider>
  )

}

export default App

const styles = StyleSheet.create({})
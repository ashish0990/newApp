import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { CommonStyles } from '@constants/CommonStyles'
import Header from '@components/header/Toolbar'
import Colors from '@themes/Colors'
import AppTitle from '@components/AppTitle'
import AppSubtitle from '@components/AppSubtitle'
import InputField from '@components/inputs/InputField'
import PasswordField from '@components/inputs/PasswordField'
import Button from '@components/buttons/Button'
import SearchField from '@components/inputs/SearchField'

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('')
  const [password, setpassword] = useState('');
  return (
    <View style={CommonStyles.container}>
      <Header />
      <AppTitle title='Welcome to Beitak' />
      <AppSubtitle subtitle='Login to continue!' />

      <InputField
        label='Email'
        placeholder='Enter your email address'
        inputContainerStyle={{ marginTop: 40 }}
      />


      <PasswordField
        value={password}
        onChangeText={(pass) => setpassword(pass)}
        label='Password'
        placeholder='Password'
        inputContainerStyle={{ marginTop: 20 }}
      />

      <Button title='hello' isBorderButton />
      <Button title='Login' onPress={() => navigation.navigate("HomeScreen")} />
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({})
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { CommonStyles } from '@constants/CommonStyles'
import { Images } from '@assets/images/Index'

const SplashScreen = ({navigation}:any) => {

    useEffect(()=>{
       setTimeout(()=>{
        navigation.navigate("LoginScreen")
       },3000)
    },[])
  return (
    // <View style={CommonStyles.container}>
    <ImageBackground source={Images.SPLASH} style={[CommonStyles.container,{alignItems:'center'}]} imageStyle={{height:662,width:390}}>
   <Image source={Images.BEITAK} style={[CommonStyles.beitakImage,{marginTop:"8%"}]}/>

    </ImageBackground>
    // </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  
})
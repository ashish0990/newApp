import { Dimensions, Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Images } from '@assets/images/Index'
import Colors from '@themes/Colors'
import { CommonStyles } from '@constants/CommonStyles'
import { Poppins } from '@themes/Fonts'
import Button from '@components/buttons/Button'

const { width, height } = Dimensions.get('window')

const CURVE_WIDTH = width * 1.3
const CURVE_HEIGHT = height

const WelcomeScreen = () => {
    return (
        <View style={styles.container}>
            <Image
                source={Images.WELCOME}
                style={styles.welcomeImg}
                resizeMode="cover"
            />

            <View style={styles.curve}>
                <Image source={Images.BEITAK} style={[CommonStyles.beitakImage, { marginTop: 50 }]} />
              
            
            </View>
            {/* <View style={CommonStyles.container}> */}
              <Text style={{ fontSize: 20, marginTop: 15, fontFamily: Poppins.regular }}>Search Smart, Choose</Text>
                <Text style={{ fontSize: 30, fontFamily: Poppins.bold }}>Better, Live Happy!</Text>
                <Text style={{ fontSize: 13, fontFamily: Poppins.regular, color: '#00000099' }}>From shortlist to site visit everything in one place.</Text>
                <Button title='Login' isBorderButton   style={{ width: '100%',marginTop:20}} />
                <Button title='Sign Up' style={{ width: '100%',marginTop:20 }} />
            {/* </View> */}



        </View>
    )
}

export default WelcomeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        alignItems: 'center',
    },

    welcomeImg: {
        width: '100%',
        height: 420,
    },

    curve: {
        position: 'absolute',
        top: 310,
        width: CURVE_WIDTH,
        height: CURVE_HEIGHT,
        backgroundColor: Colors.white,
        borderTopLeftRadius: 300,
        borderTopRightRadius: 300,
        alignItems: 'center',
        
        // paddingHorizontal:20
    },
})
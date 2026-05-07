import { StyleSheet, Text, TextProps } from 'react-native'
import React from 'react'
import { Poppins } from '@themes/Fonts';
import Colors from '@themes/Colors';

type TitleProps = TextProps & {
    title: string;
}

const AppTitle = ({ title, style, ...rest }: TitleProps) => {
    return (
        <Text style={[styles.title, style]} {...rest}>
            {title}
        </Text>
    )
}

export default AppTitle

const styles = StyleSheet.create({
    title: {
        fontSize: 18,
        fontFamily: Poppins.regular,
        marginTop: 25,
        color:Colors.black
    },
})
import { StyleSheet, Text, TextProps, View } from 'react-native'
import React from 'react'
import { Poppins } from '@themes/Fonts';
import Colors from '@themes/Colors';

type SubtitleProps = TextProps & {
    subtitle: string;
}
const AppSubtitle = ({ subtitle, style, ...rest }: SubtitleProps) => {
    return (
        <Text style={[styles.subtitle, style]} {...rest}>
            {subtitle}
        </Text>
    )
}

export default AppSubtitle

const styles = StyleSheet.create({
    subtitle: {
        fontSize: 22,
        fontFamily: Poppins.bold,
        marginTop: 2,
        color: Colors.black
    },
})
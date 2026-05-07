import { StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle } from 'react-native'
import React, { forwardRef } from 'react'
import Colors from '@themes/Colors';
import { Poppins } from '@themes/Fonts';

export type InputProps = TextInputProps & {
    inputContainerStyle?: StyleProp<ViewStyle>;
    label?: string;
    labelStyle?: StyleProp<TextStyle>;
    inputWrapperStyle?: StyleProp<ViewStyle>;
    left?: React.ReactNode;
    right?: React.ReactNode;
}

const InputField = forwardRef<TextInput, InputProps>(
    ({ inputContainerStyle, inputWrapperStyle, label, labelStyle, style, left, right, ...rest }, ref) => {
        return (
            <View style={[styles.container, inputContainerStyle]}>
                {label && <Text style={[styles.labelTxt, labelStyle]}>{label}</Text>}

                <View style={[styles.inputWrapper, inputWrapperStyle]}>
                    {left && <View style={{ marginRight: 10, zIndex: 99 }}>{left}</View>}

                    <TextInput
                        ref={ref}
                        style={[styles.input, style]}
                        cursorColor={Colors.gray}
                        placeholderTextColor={Colors.lightBlack}
                        {...rest}
                    />
                    {right && <View style={{ marginRight: 14, }}>{right}</View>}
                </View>
            </View>
        )
    }
)

export default InputField

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingLeft: 16,
        backgroundColor: Colors.gray,
        minHeight: 50,
    },
    input: {
        flex: 1,
        height: '100%',
        paddingVertical: 10,
        color: '#000',
    },
    labelTxt: {
        fontSize: 16,
        marginBottom: 4,
        fontFamily: Poppins.semibold
    }
})
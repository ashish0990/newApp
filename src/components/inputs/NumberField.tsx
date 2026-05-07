import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import InputField, { InputProps } from './InputField'
import { Icons } from '@assets/icons'
// import { CountryPicker } from "react-native-country-codes-picker";

export type SelectedCountry = {
    dial_code: string;
    flag: string;
};

type NumberFieldProps = InputProps & {
    onCountryChange: (country: SelectedCountry) => void;
}


const NumberField = ({ onCountryChange, ...props }: NumberFieldProps) => {
    const [show, setShow] = useState(false);
    const [country, setCountry] = useState<SelectedCountry>({ dial_code: "+91", flag: "🇮🇳" });
    return (
        <>
            <InputField
                {...props}
                keyboardType="phone-pad"
                // right={<Image source={Icons.CONTACT} style={{ height: 24, width: 24 }} />}
                left={
                    <TouchableOpacity
                        style={styles.countryPickerTrigger}
                        onPress={() => setShow(true)}
                        activeOpacity={0.7}
                    >
                        {/* <Text style={styles.flagStyle}>{country.flag}</Text> */}
                        <Text style={styles.codeStyle}>{country.dial_code}</Text>
                        <View style={styles.separator} />
                    </TouchableOpacity>
                }
            />

            {/* {
                show &&
                (
                    <CountryPicker
                        show={show}
                        style={{
                            modal: { maxHeight: "80%" },
                        }}
                        pickerButtonOnPress={(item) => {
                            const { flag, dial_code } = item
                            setCountry({ dial_code, flag });
                            onCountryChange?.({ dial_code, flag });
                            setShow(false);
                        }}
                        onBackdropPress={() => setShow(false)}
                        onRequestClose={() => setShow(false)}
                        lang={'en'}
                    />
                )
            } */}
        </>
    )
}

export default NumberField

const styles = StyleSheet.create({
    countryPickerTrigger: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    flagStyle: {
        fontSize: 18,
        marginRight: 5,
    },
    codeStyle: {
        fontSize: 13,
        color: '#000',
        fontWeight: '500',
    },
    separator: {
        width: 1,
        height: 20,
        backgroundColor: '#1C1C1C33',
        marginLeft: 10,
    }
})
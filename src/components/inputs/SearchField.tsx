import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import InputField, { InputProps } from './InputField'
import { Icons } from '@assets/icons'
type SearchProps = InputProps & {
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;

}

const SearchField = ({ value, onChangeText, placeholder = "Search", ...props }: SearchProps) => {

    const clearSearch = () => {
        onChangeText('')
    }

    return (
        <InputField
            placeholder={placeholder}
            value={value}
            onChangeText={(text: string) => onChangeText(text)}
            left={<Image source={Icons.SEARCH} style={styles.icon} />}
            right={
                value?.length > 0
                &&
                (<TouchableOpacity onPress={clearSearch}>
                    {/* <Image source={Icons.CROSS} style={styles.icon} /> */}
                </TouchableOpacity>)
            }
            {...props}
        />
    )
}

export default SearchField

const styles = StyleSheet.create({
    icon: {
        height: 18,
        width: 18
    }
})
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import InputField, { InputProps } from './InputField'
import { formattedAmount, sanitizeAmount } from '@utils/currency';

type AmountProps = InputProps & {
    value: string;
    onChangeText: (text: string) => void;
}
const AmountField = ({ value, onChangeText, ...props }: AmountProps) => {
    const handleChange = (text: string) => {
        const cleaned = sanitizeAmount(text)
        onChangeText(cleaned)
    }
    return (
        <InputField
            {...props}
            value={formattedAmount(value, '$')}
            onChangeText={handleChange}
            keyboardType='numeric'
            placeholder="$ 0.00"
        />
    )
}
export default AmountField;
const styles = StyleSheet.create({
    prefix: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
    }
})
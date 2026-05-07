import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import React, { useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown';
import { DropdownProps } from 'react-native-element-dropdown/lib/typescript/components/Dropdown/model';
import Colors from '@themes/Colors';

// export type DropdownOption<T = any> = {
//     label: string;
//     value: T;
// };

type RequiredDropdownProps<T> = Pick<DropdownProps<T>, 'data' | 'onChange'>;

type OptionalDropdownProps<T> = Partial<Omit<DropdownProps<T>, 'data' | 'onChange'>>;

interface AppDropdownProps<T> extends RequiredDropdownProps<T>, OptionalDropdownProps<T> {
    label?: string;
    error?: string;
    containerStyle?: ViewStyle;
}

const AppDropdown = <T,>(props: AppDropdownProps<T>) => {

    const {
        data = [],
        onChange,
        value,
        placeholder = "Select",
        label,
        error,
        style,
        containerStyle,
        placeholderStyle,
        selectedTextStyle,
        activeColor = 'white',
        fontFamily = '',
        searchPlaceholder = 'Search',
        ...rest
    } = props;

    const [isFocus, setIsFocus] = useState(false);

    return (
        <View style={[styles.container,containerStyle]}>
            {label && <Text style={styles.inputLabel}>{label}</Text>}

            <Dropdown
                showsVerticalScrollIndicator={false}
                autoScroll={false}
                style={[styles.dropDownStyle,style]}
                activeColor={activeColor}
                placeholderStyle={StyleSheet.flatten([styles.defaultPlaceholder, placeholderStyle])}
                selectedTextStyle={StyleSheet.flatten([styles.defaultSelectedText, selectedTextStyle])}
                itemTextStyle={styles.dropdownItemText}
                containerStyle={styles.dropdownContainer}
                data={data}
                labelField="label"
                valueField="value"
                value={value}
                placeholder={placeholder}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                    if (onChange) onChange(item);
                    setIsFocus(false);
                }}
                fontFamily={fontFamily}
                searchPlaceholder={searchPlaceholder}
                inputSearchStyle={styles.searchContainer}
                {...rest}
            />

        </View>
    )
}

export default AppDropdown;

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 7,
    },
    dropDownStyle: {
        height: 50,
        backgroundColor: 'white',
        borderRadius: 4,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#1C1C1C33',
    },
    defaultPlaceholder: {
        fontSize: 14,
        color: 'black',
    },
    defaultSelectedText: {
        fontSize: 16,
    },
    dropdownContainer: {
        backgroundColor: Colors.secondary,
        borderRadius: 4,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        borderWidth: 0,
        overflow: 'hidden',
        marginTop: 2
    },
    dropdownItemText: {
        color: Colors.COLOR_BLACK,
        fontSize: 14,
    },
    searchContainer:{
        backgroundColor: 'white',
        margin: 0,
        borderTopRightRadius: 4,
        borderTopLeftRadius: 4
    }

})
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { AppButton, BaseBottomSheet, Colors, Icons, Poppins } from './BaseBottomSheet'

type LANGUAGE_OPTIONSBottomSheetProps = {
    visible?: boolean
    onClose?: () => void
    onLeftBtnPress?: () => void,
    onRightBtnPress?: () => void,
}
const LANGUAGE_OPTIONS = {
    ENGLISH: 'english' as const,
    ARABIC: 'arabic' as const,
}
type UserRole = typeof LANGUAGE_OPTIONS[keyof typeof LANGUAGE_OPTIONS]

interface RadioOptionProps {
    label: string
    value: UserRole
    selectedValue: UserRole
    onSelect: (value: UserRole) => void
}

const ROLE_OPTIONS: Array<{ value: UserRole; label: string }> = [
    { value: LANGUAGE_OPTIONS.ENGLISH, label: 'English' },
    { value: LANGUAGE_OPTIONS.ARABIC, label: 'Arabic' },
]

const LanguageBottomSheetDialog = ({ visible, onClose, onLeftBtnPress, onRightBtnPress }: LANGUAGE_OPTIONSBottomSheetProps) => {
    const [userRole, setUserRole] = useState<UserRole>("english")
    const RadioOption: React.FC<RadioOptionProps> = ({
        label,
        value,
        selectedValue,
        onSelect,
    }) => {
        const isSelected = value === selectedValue
        return (
            <TouchableOpacity
                style={styles.radioButtonContainer}
                onPress={() => onSelect(value)}
                activeOpacity={0.7}
            >
                <Image
                    source={isSelected ? Icons.RADIO_ACTIVE : Icons.RADIO_INACTIVE}
                    style={styles.radioIcon}
                />
                <Text style={styles.radioLabel}>{label}</Text>
            </TouchableOpacity>
        )
    }
    return (
        <BaseBottomSheet visible={visible} onClose={onClose}>
            <Text style={styles.title}>Language</Text>
            <Text style={styles.heading}>Select suitable language</Text>
            {ROLE_OPTIONS.map((option) => (
                <RadioOption
                    key={option.value}
                    label={option.label}
                    value={option.value}
                    selectedValue={userRole}
                    onSelect={setUserRole}
                />
            ))}
            <View style={styles.btnContainer}>
                <AppButton title='Cancel' style={styles.clearBtn} titleStyle={{ color: Colors.black, fontSize: 14 }} onPress={onLeftBtnPress ?? onClose} />
                <AppButton title='Continue' style={{ flex: 2, }} onPress={onRightBtnPress ?? onClose} titleStyle={{ fontSize: 14 }} />
            </View>
        </BaseBottomSheet>
    )
}
export default LanguageBottomSheetDialog

const styles = StyleSheet.create({
    title: {
        fontFamily: Poppins.semibold,
        fontSize: 20,
    },
    heading: {
        fontFamily: Poppins.semibold,
        fontSize: 16,
        marginTop: 30,
        marginBottom: 16
    },
    clearBtn: { flex: 2, backgroundColor: Colors.white, borderColor: Colors.lightBlack, borderWidth: 1 },
    radioButtonContainer: { flexDirection: "row", alignItems: "center", gap: 5, marginBottom: 17 },
    radioIcon: { tintColor: Colors.primary, height: 30, width: 30, },
    radioLabel: { fontFamily: Poppins.regular, fontSize: 14, color: Colors.textColor },
    btnContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 50, gap: 18 }
})


import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import BaseBottomSheet from './BaseBottomSheet'
import AppButton from '@components/AppButton'
import Colors from '@themes/Colors'
import { Poppins } from '@themes/Fonts'
import PasswordField from '@components/inputs/PasswordField'
type ChangePasswordProps = {
    isVisible?: boolean
    onClose?: () => void
    onLeftBtnPress?: () => void,
    onRightBtnPress?: () => void,
}
const ChangePasswordBottomSheetDialog: React.FC<ChangePasswordProps> = ({ isVisible, onClose, onLeftBtnPress, onRightBtnPress }) => {
    const [currentPassword, setCurrentPassword] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    return (
        <BaseBottomSheet visible={isVisible} onClose={onClose}>
            <Text style={styles.title}>Change Password</Text>
            <PasswordField
                value={currentPassword}
                onChangeText={(pass) => setCurrentPassword(pass)}
                label='Current Password'
                placeholder='************'
                inputContainerStyle={{ marginTop: 30 }}
            />
            <PasswordField
                value={newPassword}
                onChangeText={(pass) => setNewPassword(pass)}
                label='New Password'
                placeholder='************'
                inputContainerStyle={styles.InputField}
            />
            <PasswordField
                value={confirmPassword}
                onChangeText={(pass) => setConfirmPassword(pass)}
                label='Confirm Password'
                placeholder='************'
                inputContainerStyle={styles.InputField}
            />
            <View style={styles.btnContainer}>
                <AppButton title='Cancel' style={styles.clearBtn} titleStyle={{ color: Colors.black, fontSize: 14 }} onPress={onLeftBtnPress ?? onClose} />
                <AppButton title='Update' style={{ flex: 2, }} onPress={onRightBtnPress ?? onClose} titleStyle={{ fontSize: 14 }} />
            </View>
        </BaseBottomSheet>
    )
}
export default ChangePasswordBottomSheetDialog
const styles = StyleSheet.create({
    title: { fontFamily: Poppins.semibold, fontSize: 20, color: Colors.black },
    clearBtn: { flex: 2, backgroundColor: Colors.white, borderColor: Colors.lightBlack, borderWidth: 1, color: Colors.black },
    btnContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 60, gap: 18 },
    InputField: { marginTop: 20 }
})




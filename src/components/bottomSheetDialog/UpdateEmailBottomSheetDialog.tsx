import { KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import BaseBottomSheet from './BaseBottomSheet'
import AppButton from '@components/AppButton'
import Colors from '@themes/Colors'
import { Poppins } from '@themes/Fonts'
import InputField from '@components/inputs/InputField'
type UpdateEmailProps = {
    isVisible?: boolean
    onClose?: () => void
    onLeftBtnPress?: () => void,
    onRightBtnPress?: () => void,
}
const UpdateEmailBottomSheetDialog: React.FC<UpdateEmailProps> = ({ isVisible, onClose, onLeftBtnPress, onRightBtnPress }) => {
    const [email, setEmail] = useState<string>('');

    return (
        <BaseBottomSheet isVisible={isVisible} onClose={onClose}>
            <Text style={styles.title}>Update Email</Text>
            <InputField
                value={email}
                onChangeText={(v) => setEmail(v)}
                label='New Email Address'
                placeholder='Enter email address'
                inputContainerStyle={{ marginTop: 30 }}
                style={{ fontFamily: Poppins.regular }}
            />
            <View style={styles.btnContainer}>
                <AppButton title='Cancel' style={styles.clearBtn} titleStyle={{ color: Colors.black, fontSize: 14 }} onPress={onLeftBtnPress ?? onClose} />
                <AppButton title='Continue' style={{ flex: 2, }} onPress={onRightBtnPress ?? onClose} titleStyle={{ fontSize: 14 }} />
            </View>
        </BaseBottomSheet>
    )
}
export default UpdateEmailBottomSheetDialog
const styles = StyleSheet.create({
    title: { fontFamily: Poppins.semibold, fontSize: 20, color: Colors.black },
    clearBtn: { flex: 2, backgroundColor: Colors.white, borderColor: Colors.lightBlack, borderWidth: 1, color: Colors.black },
    btnContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 60, gap: 18 },
})


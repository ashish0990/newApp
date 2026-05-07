import { ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Button from '@components/buttons/Button'
import { Icons } from '@assets/icons'
import FileUploaderBottomSheetDialog from '@components/bottomSheetDialog/FileUploaderBottomSheetDialog'
import ChangePasswordBottomSheetDialog from '@components/bottomSheetDialog/ChangePasswordBottomSheetDialog'
import UpdateEmailBottomSheetDialog from '@components/bottomSheetDialog/UpdateEmailBottomSheetDialog'
import FilterBottomSheetDialog from '@components/bottomSheetDialog/FilterBottomSheetDialog'

const HomeScreen = ({ navigation }: any) => {
    // const [successDialog, setSuccessDialog] = useState(false)
    // const [confirmDialog, setConfirmDialog] = useState(false)
    const [title, setTitle] = useState("")
    // const [message, setMessage] = useState('')
    const [icon, setIcon] = useState<ImageSourcePropType>()
    const [bottomSheetDialog, setBottomSheetDialog] = useState(false)

    // const popupHandler = ({ visible, title, message, icon }: any) => {
    //     setSuccessDialog(visible),
    //         setTitle(title),
    //         setMessage(message),
    //         setIcon(icon)
    // }
    // const confirmHandler = ({ visible, title, message, icon }: any) => {
    //     setConfirmDialog(visible),
    //         setTitle(title),
    //         setMessage(message),
    //         setIcon(icon)
    // }
    // const bottomSheetHandler = ({ visible, title, message, icon }: any) => {
    //     setBottomSheetDialog(visible),
    //         setTitle(title),
    //         setIcon(icon)
    // }

    return (
        <View style={{ justifyContent: "center", alignItems: "center", gap: 20, flex: 1, backgroundColor: "brown" }}>
            <Text>HomeScreen</Text>
            {/* <Button title='Success' onPress={() => popupHandler({ visible: true, title: "Password Updated!", message: "Your password has been updated successfully.", icon: Icons.CHECK_SIGN })} />
            <Button title='Error' onPress={() => popupHandler({ visible: true, title: "Failed to upload document!", message: "An error occured while uploading the document. Retry uploading your document after sometime.", icon: Icons.ERROR_SIGN })} />
            <Button title='Warning' onPress={() => popupHandler({ visible: true, title: "Document verification pending!", message: "Your document is under verification process. You will be notified on verification is done.", icon: Icons.WARNNG_SIGN })} />
            <Button title='Confirm Dialog' onPress={() => confirmHandler({ visible: true, title: "Delete Account", message: "Are you sure you want to delete your account?", icon: Icons.WARNNG_SIGN })} />
            
            <AlertDialog visible={successDialog} onClose={() => setSuccessDialog(false)} icon={icon} title={title} message={message} />
            <ConfirmDialog visible={confirmDialog} onClose={() => setConfirmDialog(false)} title={title} message={message} /> */}
            <Button title='BottomSheet' onPress={() => navigation.navigate("ChatScreen")} />
            {/* <FilterBottomSheetDialog visible={bottomSheetDialog} onClose={() => setBottomSheetDialog(false)} /> */}
            {/* <LanguageBottomSheetDialog visible={bottomSheetDialog} onClose={() => setBottomSheetDialog(false)} /> */}
            {/* <FileUploaderBottomSheetDialog visible={bottomSheetDialog} onClose={() => setBottomSheetDialog(false)} /> */}
            {/* <ChangePasswordBottomSheetDialog isVisible={bottomSheetDialog} onClose={() => setBottomSheetDialog(false)} /> */}
            {/* <UpdateEmailBottomSheetDialog isVisible={bottomSheetDialog} onClose={() => setBottomSheetDialog(false)} /> */}
        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})
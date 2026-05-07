import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { AppButton, BaseBottomSheet, Colors, Icons, Poppins } from './BaseBottomSheet'
type FileUploaderBottomSheetProps = {
    visible?: boolean
    onClose?: () => void
    onLeftBtnPress?: () => void,
    onRightBtnPress?: () => void,
}
const FileUploaderBottomSheetDialog = ({ visible, onClose, onLeftBtnPress, onRightBtnPress }: FileUploaderBottomSheetProps) => {
    return (
        <BaseBottomSheet visible={visible} onClose={onClose}>
            <Text style={styles.title}>Become an agent</Text>
            <Text style={styles.heading}>Upload License/Relevant Document</Text>
            <TouchableOpacity style={styles.FileUploaderContainer} activeOpacity={0.8}>
                <Image source={Icons.UPLOAD} style={{ height: 28, width: 28 }} />
                <Text style={styles.uploadTxt}>Upload a document</Text>
                <Text style={styles.optionalTxt}>({'Optional'})</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <AppButton title='Cancel' style={styles.clearBtn} titleStyle={{ color: Colors.black }} onPress={onLeftBtnPress ?? onClose} />
                <AppButton title='Update' style={{ width: "45%" }} onPress={onRightBtnPress ?? onClose} />
            </View>
        </BaseBottomSheet>
    )
}
export default FileUploaderBottomSheetDialog

const styles = StyleSheet.create({
    title: {
        fontFamily: Poppins.semibold,
        fontSize: 20,
    },
    heading: {
        fontFamily: Poppins.semibold,
        fontSize: 16,
        marginTop: 30,
        marginBottom: 14
    },
    uploadTxt: {
        fontFamily: Poppins.semibold,
        fontSize: 14,
        color: Colors.black
    },
    optionalTxt: {
        fontFamily: Poppins.semibold,
        fontSize: 12,
        color: Colors.lightBlack
    },
    clearBtn: { width: "45%", backgroundColor: Colors.white, borderColor: Colors.lightBlack, borderWidth: 1 },
    FileUploaderContainer: {
        borderWidth: 2,
        borderColor: Colors.primary,
        borderRadius: 6,
        height: 120,
        width: "100%",
        borderStyle: "dashed",
        alignSelf: "center",
        marginBottom: 46,
        justifyContent: "center",
        alignItems: "center"
    }
})

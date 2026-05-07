import { Image, Modal, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import React, { ReactNode } from 'react'
import Colors from '@themes/Colors'
import { Icons } from '@assets/icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import KeyboardWrapper from '@components/KeyboardWrapper'
type BaseBottomSheetProps = {
    isVisible?: boolean
    onClose?: () => void
    children?: ReactNode
}
const BaseBottomSheet = ({ isVisible, onClose, children }: BaseBottomSheetProps) => {
    const insets = useSafeAreaInsets()
    return (
        <Modal
            animationType={'slide'}
            transparent
            visible={isVisible}
            hardwareAccelerated
            statusBarTranslucent>
            <TouchableWithoutFeedback onPress={onClose}>
                <KeyboardWrapper>
                    <View style={styles.overlay}>
                        <TouchableWithoutFeedback>
                            <View style={[styles.rootContainer]}>
                                <TouchableOpacity style={{ alignSelf: "flex-end" }} activeOpacity={0.7} onPress={onClose}>
                                    <Image source={Icons.CLOSE_SING} style={{ height: 24, width: 24 }} resizeMode="contain" />
                                </TouchableOpacity>
                                {children}
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </KeyboardWrapper>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

export default BaseBottomSheet
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: Colors.backDrop,
        justifyContent: "flex-end"
    },
    rootContainer: {
        maxHeight: "90%",
        width: "100%",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: Colors.white,
        padding: 20,
    },
})
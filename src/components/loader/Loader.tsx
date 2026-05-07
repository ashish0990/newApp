import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Colors from '@themes/Colors'

type LoaderProps = {
    show: boolean
    hide?: () => void
}

export default ({ show, hide }: LoaderProps) => {
    return (
        <Modal
            visible={show}
            transparent={true}
            onDismiss={hide}
            statusBarTranslucent>
            <View style={styles.backdrop}>
                <ActivityIndicator size={'large'} color={Colors.primary} />
            </View>

        </Modal>
    )
}



const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'center',
    }

})

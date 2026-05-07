import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Colors from '@themes/Colors'
import { Poppins } from '@themes/Fonts'
import InputField from '@components/inputs/InputField'
import { Icons } from '@assets/icons'
type ChatMessagesProps = {
    id: string,
    message: string,
    time: string,
    sender: string
}
const chatMessages: Array<ChatMessagesProps> = [
    {
        id: "1",
        message: "Hey there!",
        time: "4:00 PM",
        sender: "you"
    },
    {
        id: "2",
        message: "What are you doing?",
        time: "4:02 PM",
        sender: "other1"
    },
    {
        id: "3",
        message: "Hello Mark, I saw the property and was wondering if the balcony is connected with bedroom?",
        time: "4:03 PM",
        sender: "other2"
    },
    {
        id: "4",
        message: "Hello Mark, thanks for reaching out. Talking about the connectivity, yes it is connected with master-bedroom as well.",
        time: "4:05 PM",
        sender: "you"
    },
    {
        id: "5",
        message: "Oh that’s nice, also do you provide parking area separately?sfsfs fsfsa fasfjksajfsdajfjsdjf safjklasdf kasf",
        time: "4:06 PM",
        sender: "other4"
    },

]
const renderItem = ({ item }: { item: ChatMessagesProps }) => {

    return (
        <View style={{ marginVertical: 10 }}>
            <Text style={[styles.timeStyle, { alignSelf: item?.sender == "you" ? "flex-end" : "flex-start" }]}>{item.time}</Text>
            <View style={item.sender == 'you' ? styles.myMessageContainer : styles.otherMessageContainer}>
                <Text style={[styles.messageText]}>{item?.message}</Text>
            </View>
        </View>
    )
}
const ChatScreen = () => {
    return (
        <View style={{ flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 }}>
            <FlatList
                keyExtractor={(item) => item.id}
                data={chatMessages}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
            />
            <InputField
                inputWrapperStyle={styles.inputContainerStyle}
                placeholder='Write a message.....'
                multiline
                style={{
                    paddingVertical: 20,
                    maxHeight: 70
                }}
                right={
                    <TouchableOpacity activeOpacity={0.7}>
                        <Image source={Icons.UPLOAD} style={{ height: 25, width: 25 }} />
                    </TouchableOpacity>}
            />

        </View>
    )
}
export default ChatScreen
const commonMessageBoxStyle = StyleSheet.create({
    messageContainer: {
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        maxWidth: "80%",
        flex: 1,
        padding: 14,
    },
})
const styles = StyleSheet.create({
    myMessageContainer: {
        ...commonMessageBoxStyle.messageContainer,
        backgroundColor: Colors.secondary,
        borderBottomLeftRadius: 12,
        alignSelf: "flex-end"
    },
    otherMessageContainer: {
        ...commonMessageBoxStyle.messageContainer,
        backgroundColor: Colors.gray,
        borderBottomRightRadius: 12,
        alignSelf: "flex-start"
    },
    messageText: {
        fontFamily: Poppins.regular,
        fontSize: 14
    },
    timeStyle: {
        fontFamily: Poppins.regular,
        fontSize: 11,
        color: "#000000B2"
    },
    inputContainerStyle: {
        borderRadius: 78,
        borderWidth: 1,
        borderColor: '#0000004D',
        backgroundColor: Colors.white
    }
})
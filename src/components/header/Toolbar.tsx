import { Image, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native'
import React from 'react'
import Colors from '@themes/Colors';
import { useNavigation } from '@react-navigation/native';
import { Icons } from '@assets/icons';
import { Poppins } from '@themes/Fonts';

type ToolbarProps = {
  title?: string;
  titleStyle?: TextStyle
  right?: React.ReactNode;

}

const Toolbar = ({ title, titleStyle, right }: ToolbarProps) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={{ position: 'absolute', zIndex: 1 }} onPress={() => navigation.goBack()}>
        <Image source={Icons.BACK} style={{ height: 46, width: 46 }} />
      </TouchableOpacity>
      <Text style={[styles.title, titleStyle]}>{title}</Text>

      {right && <View style={{ position: 'absolute', zIndex: 1, right: 14 }}>{right}</View>}
    </View>
  )
}

export default Toolbar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    minHeight: 48,
  },
  title: {
    color: Colors.black,
    fontSize: 18,
    flex: 1,
    textAlign: 'center',
    fontFamily: Poppins.bold
  },
})
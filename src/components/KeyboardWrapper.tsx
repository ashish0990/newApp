import React, { FC, ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, View, StyleProp, ViewStyle } from 'react-native';

interface KeyboardWrapperProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    behavior?: 'height' | 'position' | 'padding';
}

const KeyboardWrapper: FC<KeyboardWrapperProps> = ({
    children,
    style,
    behavior = 'padding',
}) => {
    if (Platform.OS === 'ios') {
        return (
            <KeyboardAvoidingView
                style={[{ flex: 1 }, style]}
                behavior={behavior}
            >
                {children}
            </KeyboardAvoidingView>
        );
    }

    return <View style={[{ flex: 1 }, style]}>{children}</View>;
};

export default KeyboardWrapper;
import React, { useRef } from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  Text,
  View,
  StyleSheet,
} from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function SlideButton({
  title = '',
  sub = '',
  onPress = () => {},
  style,
}) {
  const progress = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 140,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(progress, {
      toValue: 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  };

  // interpolate for subtle scale and chevron translate
  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.98],
  });
  const iconTranslateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 8],
  });
  const iconOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.95],
  });

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
    >
      <Animated.View style={[styles.button, { transform: [{ scale }] }, style]}>
        {/* <Text style={styles.label}>{title}</Text> */}
        {/* <Text style={styles.labels}>{sub}</Text> */}

        <Animated.View
          style={[
            styles.iconWrap,
            {
              transform: [{ translateX: iconTranslateX }],
              opacity: iconOpacity,
            },
          ]}
        >
          <Ionicons name="chevron-forward" size={25} color="#fff" />
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#066e03',
    backgroundColor: '#066e03', // green similar to your screenshot
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    maxWidth: 360,
    shadowRadius: 6,
    elevation: 3,
    alignSelf: 'flex-start', // shrink to content like the screenshot
  },
  label: {
    color: '#066e03',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 6,
    maxWidth: 360,
  },
  labels: {
    color: '#066e03',
    fontSize: 8,
    fontWeight: '600',
    marginRight: 6,
    maxWidth: 360,
  },
  iconWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

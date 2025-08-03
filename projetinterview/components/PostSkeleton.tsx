import React, { useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const PostSkeleton = () => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Animated.View style={[styles.avatar, { opacity }]} />
        <View style={styles.userInfo}>
          <Animated.View style={[styles.userName, { opacity }]} />
          <Animated.View style={[styles.timestamp, { opacity }]} />
        </View>
      </View>
      <Animated.View style={[styles.content, { opacity }]} />
      <Animated.View style={[styles.content2, { opacity }]} />
      <View style={styles.footer}>
        <Animated.View style={[styles.likeButton, { opacity }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    height: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 4,
    width: '40%',
  },
  timestamp: {
    height: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    width: '30%',
  },
  content: {
    height: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
    width: '100%',
  },
  content2: {
    height: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 12,
    width: '80%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    width: 60,
    height: 24,
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
  },
});

export default PostSkeleton;
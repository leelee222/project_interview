import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { memo, useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type User = {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  image: string;
};

type PostProps = {
  id: number;
  title: string;
  body: string;
  reactions: { likes: number; dislikes: number };
  user: User;
  tags: string[];
};

const PostItem = ({ id, title, body, reactions, user, tags }: PostProps) => {
  const [likes, setLikes] = useState(reactions.likes);
  const [liked, setLiked] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loadLikedState = async () => {
      try {
        const likedState = await AsyncStorage.getItem(`liked_${id}`);
        const savedLikes = await AsyncStorage.getItem(`likes_${id}`);
        
        if (likedState !== null) {
          setLiked(JSON.parse(likedState));
        }
        if (savedLikes !== null) {
          setLikes(JSON.parse(savedLikes));
        }
      } catch (error) {
        console.error('Error loading liked state:', error);
      }
    };
    
    loadLikedState();
  }, [id]);

  const formatTime = () => {
    const hours = Math.floor(Math.random() * 24) + 1;
    return `${hours}h`;
  };

  const handleLike = async () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    const newLiked = !liked;
    const newLikes = newLiked ? likes + 1 : likes - 1;

    setLiked(newLiked);
    setLikes(newLikes);

    try {
      await AsyncStorage.setItem(`liked_${id}`, JSON.stringify(newLiked));
      await AsyncStorage.setItem(`likes_${id}`, JSON.stringify(newLikes));
    } catch (error) {
      console.error('Error saving liked state:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: user.image }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.timestamp}>{formatTime()}</Text>
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      
      {tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {tags.slice(0, 3).map((tag, index) => (
            <Text key={index} style={styles.tag}>
              #{tag}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity onPress={handleLike} style={styles.likeBtn}>
          <Animated.Text 
            style={[
              styles.likeText, 
              { transform: [{ scale: scaleAnim }] },
              liked && styles.likedText
            ]}
          >
            {liked ? '❤️' : '🤍'} {likes}
          </Animated.Text>
        </TouchableOpacity>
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
    marginRight: 12,
    backgroundColor: '#f0f0f0',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  username: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    fontSize: 12,
    color: '#0066cc',
    marginRight: 8,
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f8f8f8',
  },
  likeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  likedText: {
    color: '#e91e63',
  },
});

export default memo(PostItem);

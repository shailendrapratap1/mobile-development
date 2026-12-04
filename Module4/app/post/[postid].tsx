import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const PostIdScreen = () => {
    const { postId, postid } = useLocalSearchParams<{ postId?: string; postid?: string }>();
    const id = postId ?? postid;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PostIdScreen</Text>
      <Text style={styles.text}>Post ID : {id}</Text>
    </View>
  );
};

export default PostIdScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    },
    text:{
        fontSize:20,
        fontWeight:"bold",
    },
    title:{
        fontSize:24,
        fontWeight:"bold",
        marginBottom:20,
    },
})
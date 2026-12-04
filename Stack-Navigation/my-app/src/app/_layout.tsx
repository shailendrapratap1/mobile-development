import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'


const RootLayout = () => {
  return (
   <Stack
   
   screenOptions={{
    title:"Home",
    headerStyle:{backgroundColor:"#17650aff"},
   }
      
  

   }>
<Stack.Screen name="index"
options={{title:"Home"}} />
<Stack.Screen name="about"
options={{title:"About"}} />
<Stack.Screen name="explore"
options={{title:"Explore"}} />
   </Stack>
  )
}

export default RootLayout

const styles = StyleSheet.create({})
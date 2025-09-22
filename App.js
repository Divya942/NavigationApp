import React from 'react';
import { Button, View, Text, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons'; 

const Stack = createNativeStackNavigator();                       //creates the stack manager

export default function App() {
  return (                                          //root manager for navigation(keeps track on navigation)
    <NavigationContainer>                          
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeDrawer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

//Stack Screens
function LoginScreen({ navigation }) {                          //navigation is like a remote control to switch screens (object destructuring)
  return (
    <View style={styles.screen}>
     <Ionicons name="lock-closed" size={60} color="#ef4245ff" />
      <Text style={styles.heading}>Login Screen</Text>
      <Button title="Go to Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

//Tab Screens 
function InfoScreen() {
  return (
    <View style={styles.screen}>
      <Image
        source={require('./assets/image.jpg')} 
        style={styles.profileImage}
      />
      <Text style={styles.heading}>👤 Divya Chauhan</Text>
      <Text style={styles.text}>GPID: 81233144</Text>
      <Text style={styles.text}>📧 divya@gmail.com</Text>
      <Button title="Edit Profile" onPress={() => alert('Edit Profile Coming Soon!')} />
    </View>
  );
}

function ActivityScreen() {
  return (
    <View style={styles.screen}>
      <Ionicons name="stats-chart" size={60} color="#c62ab4ff" />
      <Text style={styles.heading}>Profile Activity</Text>
      <Text style={styles.text}>✔ Logged in 5 times this week</Text>
      <Text style={styles.text}>✔ Updated settings yesterday</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

function ProfileTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#e47158ff',
        tabBarInactiveTintColor: '#97ed86ff',
      }}
    >
      <Tab.Screen
        name="Information"
        component={InfoScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-circle" color={'#7f2581ff'} size={30} />
          ),
        }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={'#7f2581ff'} size={30} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

//Drawer Screens
const Drawer = createDrawerNavigator();

function HomeDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: '#6200ea',
        drawerInactiveTintColor: '#555',
      }}
    >
      <Drawer.Screen
        name="Profile"
        component={ProfileTabs}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.screen}>
      <Ionicons name="settings" size={60} color="#b8373dff" />
      <Text style={styles.heading}>Settings Page</Text>
      <Text style={styles.text}>🔔 Notifications: Enabled</Text>
      <Text style={styles.text}>🌙 Dark Mode: Off</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f2f8',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#6200ea',
  },
});

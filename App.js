import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import MonitorScreen from "./screens/MonitorScreen";
import SummaryScreen from "./screens/SummaryScreen";
import Icon from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Home: "home",
              Monitor: "pulse",
              Summary: "bar-chart",
            };
            return <Icon name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#007bff",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
         <Tab.Screen name="Monitor" component={MonitorScreen} />
        <Tab.Screen name="Summary" component={SummaryScreen} /> 
      </Tab.Navigator>
    </NavigationContainer>
  );
}

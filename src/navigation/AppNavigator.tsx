import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen} from '../screens/HomeScreen';
import {RoomSetupScreen} from '../screens/RoomSetupScreen';
import {TimelineEditorScreen} from '../screens/TimelineEditorScreen';
import {LiveSessionScreen} from '../screens/LiveSessionScreen';
import {colors} from '../constants/theme';
const Tab=createBottomTabNavigator();
export function AppNavigator(){return <NavigationContainer><Tab.Navigator screenOptions={{headerShown:false,tabBarStyle:{backgroundColor:colors.surface},tabBarActiveTintColor:colors.cyan}}><Tab.Screen name='Home' component={HomeScreen}/><Tab.Screen name='Room' component={RoomSetupScreen}/><Tab.Screen name='Editor' component={TimelineEditorScreen}/><Tab.Screen name='Live' component={LiveSessionScreen}/></Tab.Navigator></NavigationContainer>;}

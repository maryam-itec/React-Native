//           // App.jsx_1 (1-38)
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import React, { useEffect } from 'react';
// import { View } from 'react-native';
// import SplashScreen from 'react-native-splash-screen';

// import Search from './src/components/Search';
// // import PlatformExample from './src/components/PlatformExample';
// // import GET_API_LIST from './src/components/GET_API_LIST';
// // import DELETE_API from './src/components/DELETE_API';
// // import PATCH_API from './src/components/PATCH_API';
// // import PUT_API from './src/components/PUT_API';
// // import POST_API from './src/components/POST_API';
// // import GET_API from './src/components/GET_API';
// // import AlertExample from './src/components/AlertExample';
// // import ModalDialogBox from './src/components/ModalDialogBox';
// // import UseRefHook from './src/components/UseRefHook';
// // import StatusBarExample from './src/components/StatusBarExample';
// // import PressableComponent from './src/components/PressableComponent';
// // import Loader from './src/components/Loader';
// // import StyleWithButton from './src/components/StyleWithButton';
// // import HideShowToggle from './src/components/HideShowToggle';
// // import UseEffectHookUnmountingPhase from './src/components/UseEffectHookUnmountingPhase';
// // import UseEffectHookUpdatingPhase from './src/components/UseEffectHookUpdatingPhase';
// // import UseEffectHook from './src/components/UseEffectHook';
// // import ClassComponents from './src/components/ClassComponents';
// // import Grid from './src/components/Grid';
// // import ContactListScreen from './src/screens/Contact/ContactListScreen';
// // import LoginForm from './src/components/LoginForm';
// // import SectionListScreen from './src/components/SectionListScreen';
// // import FlatListScreen from './src/components/FlatListScreen';
// // import Styling from './src/components/Styling';
// // import InputText from './src/components/InputText';
// // import Props from './src/components/Props';
// // import UseStateHook from './src/components/UseStateHook';
// // import OnPress from './src/components/OnPress';
// // import JSX from './src/components/JSX';
// // import { Button, Text, View } from 'react-native';
// // import First from './src/components/First';

// const App = () => {
// useEffect(() => {
//      SplashScreen.hide();
//    },[]);
//   return (
//     <View style={{ flex: 1 }}>
//       {/* <Text style={ { fontSize : 30 } }>Mobile App Developer</Text>
//       <Text style={ { fontSize : 30 } }>Maryam Akbar</Text>
//       <Button title='Press Here' />
//       <First/>
//       <First/> */}
//       {/* <JSX/> */}
//       {/* <OnPress/> */}
//       {/* <UseStateHook/> */}
//       {/* <Props/> */}
//       {/* <InputText/> */}
//       {/* <Styling /> */}
//       {/* <FlatListScreen/> */}
//       {/* <SectionListScreen/> */}
//       {/* <LoginForm/> */}
//       {/* <ContactListScreen/> */}
//       {/* <Grid/> */}
//       {/* <ClassComponents/> */}
//       {/* <UseEffectHook/> */}
//       {/* <UseEffectHookUpdatingPhase /> */}
//       {/* <UseEffectHookUnmountingPhase /> */}
//       {/* <HideShowToggle /> */}
//       {/* <StyleWithButton /> */}
//       {/* <Loader/> */}
//       {/* <PressableComponent /> */}
//       {/* <StatusBarExample /> */}
//       {/* <UseRefHook /> */}
//       {/* <ModalDialogBox /> */}
//       {/* <AlertExample /> */}
//       {/* <GET_API />  */}
//       {/* <POST_API /> */}
//       {/* <PUT_API /> */}
//       {/* <PATCH_API /> */}
//       {/* <DELETE_API /> */}
//       {/* <GET_API_LIST /> */}
//       {/* <PlatformExample /> */}
//       <Search />
//     </View>
//   );
// };

// // const First = () => {
// //   return(
// //     <View>
// //       <Text style={ { fontSize : 30 } }>App</Text>
// //       <Text style={ { fontSize : 30 } }>Developer</Text>
// //     </View>
// //   );
// // };

// export default App;

//            // App.jsx_2 (39-...42) ------> Stack Navigation

// import { Alert, Button, LogBox, StyleSheet } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import React, { useEffect } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import SplashScreen from 'react-native-splash-screen';
// import Home from './src/navigation-screens/Home';
// import About from './src/navigation-screens/About';
// import Login from './src/navigation-screens/Login';
// import MyHeader from './src/navigation-screens/MyHeader';
// import Example from './src/navigation-screens/Example';

// const Stack = createNativeStackNavigator();

// const sayHello = () => {
//   Alert.alert('Hello', 'Hello User');
// };

// // const HeaderLeft = () => <Button title="One" color="red" onPress={sayHello}/>;
// // const HeaderRight = () => <Button title="Two" color="green" onPress={sayHello}/>;

// // user define component call
// const MyExample = () => <Example />;

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//   },[]); 
//   return (
//     <NavigationContainer>
//         <Stack.Navigator 
//           screenOptions={{
//             headerStyle: styles.header,
//             headerTitleStyle: styles.headerTitle,
//             headerTintColor: '#fff',
//             contentStyle: styles.screen,
//           }}
//         >
//             <Stack.Screen name="Header" component={MyHeader}
//               options={{
//                 title: '',
//                 // headerLeft: () => <Button title="One" color="red" />,
//                 // headerRight: () => <Button title="Two" color="green"/>

//                 // headerLeft: HeaderLeft,
//                 // headerRight: HeaderRight,

//                 //user define component call
//                 headerLeft: MyExample,
//               }}
//             />
//             <Stack.Screen name="Login" component={Login} 
//               // options={{
//               //   title: 'My Login Form',
//               //   headerTintColor: 'red',
//               //   headerTitleStyle: {
//               //     fontSize: 20,
//               //     color: 'yellow',
//               //   },
//               //   headerStyle: {
//               //     backgroundColor: 'red',
//               //   },
//               // }}
//             />
//             <Stack.Screen name="Home" component={Home} options={{ headerShown: false}} />
//             <Stack.Screen name="About" component={About} />
//         </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: '#6200EE',
//   },
//   headerTitle: {
//     fontWeight: 'bold',
//     fontSize: 26,
//   },
//   screen: {
//     backgroundColor: 'lightgreen',
//   },
// });

// export default App;

// // App.jsx_2 (43) ------> Drawer Navigation

// import { LogBox, StyleSheet } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import 'react-native-gesture-handler';
// import { View, Text, Button } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import { NavigationContainer } from '@react-navigation/native';

// const Drawer = createDrawerNavigator();

// const HomeScreen = ({ navigation }) => (
//   <View style={styles.screenContainer}>
//     <Text style={styles.title}>Home Screen</Text>
//     <Button title="Open Drawer" onPress={() => navigation.openDrawer() }/>
//   </View>
// );

// const ProfileScreen = ({ navigation }) => (
//   <View style={styles.screenContainer}>
//     <Text style={styles.title}>Profile Screen</Text>
//     <Button title="Open Drawer" onPress={() => navigation.openDrawer() }/>
//   </View>
// );

// const SettingScreen = ({ navigation }) => (
//   <View style={styles.screenContainer}>
//     <Text style={styles.title}>Setting Screen</Text>
//     <Button title="Open Drawer" onPress={() => navigation.openDrawer() }/>
//   </View>
// );

// const App = () => {
//     useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//    <NavigationContainer>
//     <Drawer.Navigator
//     screenOptions={{
//       drawerStyle: {
//         backgroundColor: '#e66e6e',
//         width: 240,
//       },
//       drawerLabelStyle: {
//         fontStyle: 18,
//         color: '#333',
//       },
//       headerStyle: {
//         backgroundColor: '#6200EE',
//       },
//       headerTintColor: '#fff',
//       headerTitleAlign: 'center',
//     }}
//     >
//       <Drawer.Screen name="Home" component={HomeScreen}/>
//       <Drawer.Screen name="Profile" component={ProfileScreen}/>
//       <Drawer.Screen name="Settings" component={SettingScreen}/>
//     </Drawer.Navigator>
//    </NavigationContainer> 
//   );
// };

// const styles = StyleSheet.create({
//   screenContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
// });

// export default App;

// // App.jsx_2 (44) ------> Drawer Navigation

// import { LogBox, StyleSheet } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import 'react-native-gesture-handler';
// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/Ionicons';

// const Tab = createBottomTabNavigator();

// const getTabBarIcon = (routeName, focused, color, size) => {
//   let iconName;
//   if(routeName === 'Home'){
//     iconName = focused ? 'home' : 'home-outline';
//   }
//   else if(routeName === 'Profile'){
//     iconName = focused ? 'person' : 'person-outline';
//   }
//   else if(routeName === 'Settings'){
//     iconName = focused ? 'settings' : 'settings-outline';
//   }
//   return <Icon name={iconName} size={size} color={color}/>
// };

// const HomeScreen = () => (
//   <View  style={styles.container}>
//     <Text style={styles.text}>Home Screen</Text>
//   </View>
// );

// const ProfileScreen = () => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Profile Screen</Text>
//   </View>
// );

// const SettingScreen = () => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Setting Screen</Text>
//   </View>
// );

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <NavigationContainer>
//       <Tab.Navigator 
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused , color , size}) => getTabBarIcon(route.name, focused, color, size),
//         tabBarActiveTintColor: '#007bff',
//         tabBarInactiveTintColor: 'gray',
//         tabBarStyle: {
//           paddingBottom: 5,
//           height: 60,
//         },
//       })}
//       >
//         <Tab.Screen name="Home" component={HomeScreen}/>
//         <Tab.Screen name="Profile" component={ProfileScreen}/>
//         <Tab.Screen name="Settings" component={SettingScreen}/>
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f8f9fa',
//   },
//   text: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#343a40',
//   },
// });

// export default App;

// // App.jsx_2 (45) ------> Drawer Navigation

// import 'react-native-gesture-handler';
// import { LogBox, StyleSheet } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import { NavigationContainer } from '@react-navigation/native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

// const Tab = createMaterialTopTabNavigator();

// const ChatScreen = () => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Chats</Text>
//   </View>
// );

// const StatusScreen = () => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Status</Text>
//   </View>
// );

// const CallsScreen = () => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Calls</Text>
//   </View>
// );

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <NavigationContainer>
//       <Tab.Navigator
//       screenOptions={{
//         tabBarActiveTintColor: '#007bff',
//         tabBarInactiveTintColor: 'gray',
//         tabBarStyle: {backgroundColor: '#fff'},
//         tabBarIndicatorStyle: {
//           backgroundColor: '#007bff',
//           height: 3,
//         },
//         tabBarLabelStyle: { fontSize: 16},
//       }}
//       >
//         <Tab.Screen name="Chats" component={ChatScreen}/>
//         <Tab.Screen name="Status" component={StatusScreen}/>
//         <Tab.Screen name="Calls" component={CallsScreen}/>
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f0f2f5',
//   },
//   text: {
//     fontSize: 20,
//   },
// });

// export default App;

// //App.jsx_2 (46) ------> Drawer Navigation

// import 'react-native-gesture-handler';
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import AsyncStorageExample from './src/components/AsyncStorageExample';

// const App = () => {
//     useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <View>
//       <AsyncStorageExample />
//     </View>
//   );
// };

// export default App;

// // App.jsx -> (47)

// import { LogBox, StyleSheet } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// // import ImageComponentExample from './src/components/ImageComponentExample';
// import BackgroundImageSet from './src/components/BackgroundImageSet';


// const App = () => {
//     useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <View style={styles.container}>
//       {/* <ImageComponentExample /> */}
//       <BackgroundImageSet />
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//     },
// });


// export default App;

// // App.jsx -> (48)

// import 'react-native-gesture-handler';
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// import Parent from './src/components/Parent';
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
//       useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <View style={{flex: 1}}>
//       <Parent />
//     </View>
//   );
// };

// export default App;

// // App.jsx -> (49)

// import 'react-native-gesture-handler';
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);
// import SplashScreen from 'react-native-splash-screen';
// import { store } from './src/redux/store/store';

// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// import {Provider} from 'react-redux';
// import Counter from './src/components/Counter';

// const App = () => {
//     useEffect(() => {
//       SplashScreen.hide();
//     },[]);
//   return (
//     <Provider store={store}>
//       <Counter />
//     </Provider>
//   );
// };

// export default App;

// // App.jsx -> (50)

// import 'react-native-gesture-handler';
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);
// import SplashScreen from 'react-native-splash-screen';

// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// import One from './src/components/One';

// const App = () => {
//     useEffect(() => {
//       SplashScreen.hide();
//     },[]);
//   return (
//     <View style={{ flex: 1}}>
//       <One />
//     </View>
//   );
// };

// export default App;


// // App.jsx_3 (51-...)

// import React, { useEffect } from 'react';
// import { SafeAreaProvider, } from 'react-native-safe-area-context';
// import { View , Text, TouchableOpacity } from 'react-native';
// import MyLogin from './src/components/MyLogin';
// import "./global.css";
// import { LogBox } from 'react-native';
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
//   LogBox.ignoreAllLogs();
//   useEffect(() => {
//        SplashScreen.hide();
//      },[]);
//   return(
//       <SafeAreaProvider className="flex-1">
//         <MyLogin/>
//       </SafeAreaProvider>
//   ); 
// };

// export default App;

// // App.jsx_3 (52-...)
// import "./global.css";
// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import AnimatedCardFlip from './src/components/AnimatedCardFlip';
// import { LogBox } from 'react-native';
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
// LogBox.ignoreAllLogs();
// useEffect(() => {
//      SplashScreen.hide();
//   },[]);
//   return (
//     <View className="flex-1">
//       <AnimatedCardFlip />
//     </View>
//   );
// };

// export default App;

// //-----------53 to 56-----------
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// // import Register from './src/components/Register';
// import Login from './src/components/Login';
// // import ForgotPassword from './src/components/ForgotPassword';
// import "./global.css";
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
//   LogBox.ignoreAllLogs();
//   useEffect(() => {
//      SplashScreen.hide();
//   },[]);
//   return (
//     <View className="flex-1">
//       {/* <Register /> */}
//       <Login />
//       {/* <ForgotPassword /> */}
//     </View>
//   );
// };

// export default App;

//-----------57-----------With navigation
import { LogBox } from 'react-native';
LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

import React, { useEffect } from 'react';
import Register from './src/components/Register';
import Login from './src/components/Login';
import ForgotPassword from './src/components/ForgotPassword';
import "./global.css";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from 'react-native-splash-screen';

const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();  
    }, 100);
  },[]);
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={Login} options={{headerShown: false}} />
        <Stack.Screen name="Register" component={Register} options={{headerShown: false}} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{headerShown: false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

// //-----------58 to 60---------
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import "./global.css";
// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// import UserCRUD from './src/components/UserCRUD';
// // import UserCRUD_Fun from './src/components/UserCRUD_Fun';
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//     },[]);
//   return (
//     <View className="flex-1">
//       <UserCRUD />
//       {/* <UserCRUD_Fun /> */}
//     </View>
//   );
// };

// export default App;

// //-----------61----------
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import "./global.css";
// import { View, Text } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <View>
//       <Text className="text-center text-3xl">Splash Screen</Text>
//     </View>
//   );
// };

// export default App;

// //-----------------62----------------
// import { LogBox } from 'react-native';
// LogBox.ignoreLogs(['SafeAreaView has been deprecated','This method is deprecated']);

// import "./global.css";
// import { View } from 'react-native';
// import React, { useEffect } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import SwitchUI from './src/components/SwitchUI';

// const App = () => {
//   useEffect(() => {
//     SplashScreen.hide();
//   },[]);
//   return (
//     <View className="flex-1">
//       <SwitchUI />
//     </View>
//   );
// };

// export default App;
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  Button,
  Image,
  StatusBar,
  StyleSheet,
  Alert,
  Text,
  useColorScheme,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { NavigationContainer, useIsFocused } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Register from './screens/Register';
import Login from './screens/Login';
import HomeScreens from './screens/HomeScreens';
import ADCA from './screens/ADCA';
import ADJP from './screens/ADJP';
import DCA2 from './screens/DCA2';
import DCAProgram from './screens/DCAProgram';
import AddItemScreen from './screens/AddItemScreen';
import ADPP from './screens/ADPP';
import DMO from './screens/DMO';
import HDCA from './screens/HDCA';
import HDFD from './screens/HDFD';
import { useEffect, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
// import Ionicons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function HomeStack({ navigation, appReady }) {
  const [ready, setReady] = useState(appReady);
  const [user, setUser] = useState(null);
  const isFocused = useIsFocused();

  // useEffect(() => {
  //   let mounted = true;
  //   async function prepare() {
  //     try {
  //       await SplashScreen.preventAutoHideAsync();
  //     } catch (e) {
  //       console.warn("Splash prevent failed:", e);
  //     } finally {
  //       if (mounted) setReady(true);
  //     }
  //   }
  //   prepare();
  //   return () => {
  //     mounted = false;
  //   };
  // }, []);
  console.log('ready', ready, appReady);

  // const onLayoutRootView = useCallback(async () => {
  //   if (fontsLoaded && ready) {
  //     try {
  //       await SplashScreen.hideAsync();
  //     } catch (e) {
  //       console.warn("Failed to hide splash:", e);
  //     }
  //   }
  // }, [fontsLoaded, ready]);

  useEffect(() => {
    if (!isFocused) return;
    let mounted = true;
    const refreshUser = async () => {
      try {
        const raw = await AsyncStorage.getItem('user');
        let parsed = null;
        try {
          parsed = JSON.parse(raw);
        } catch (e) {
          console.log('Error parsing:', e);
        }
        console.log('username:', parsed?.name);
        if (!mounted) return;
        if (parsed?.name != null) {
          setUser(JSON.parse(raw));
          console.log('yser', user?.name);
        } else {
          navigation.navigate('Login');
        }
      } catch (err) {
        navigation.navigate('Login');
        console.error('Error refreshing user', err);
      }
    };
    refreshUser();
    return () => {
      mounted = false;
    };
  }, [isFocused]);
  // if (!fontsLoaded || !ready) {
  //   return (
  //     <View
  //       style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
  //       onLayout={onLayoutRootView}
  //     >
  //       <ActivityIndicator size="large" />
  //       <Text style={{ marginTop: 12 }}>Loading resources...</Text>
  //     </View>
  //   );
  // }

  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreens}
          options={({ navigation }) => ({
            headerLeft: () => (
              <Ionicons
                name="menu"
                size={33}
                color="#066e03"
                style={{ marginLeft: 15 }}
                onPress={() => navigation.openDrawer()}
              />
            ),
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('Register')}
                style={{
                  marginRight: 1,
                  marginLeft: 15,
                  marginTop: 8,
                  backgroundColor: '#066e03',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    color: '#fff',
                    fontFamily: 'FiraSans-Bold.ttf',
                    fontSize: 14,
                  }}
                >
                  Welcome , {user?.name || 'user'}
                </Text>
              </TouchableOpacity>
            ),
            headerTitle: () => (
              <View>
                <Text style={styles.title}>
                  Seyon Academy{'\n'}
                  <Text
                    style={{
                      color: 'black',
                      fontSize: 14,
                      paddingLeft: 8,
                      fontStyle: 'italic',
                    }}
                  >
                    Born to Learn
                  </Text>
                </Text>
              </View>
            ),
            headerTitleAlign: 'left',
          })}
        />
        <Stack.Screen name="AddStudent" component={AddItemScreen} />
      </Stack.Navigator>
    </View>
  );
}

function CustomDrawerContent(props) {
  const { navigation, signOut } = props;
  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 20, backgroundColor: '#fff' }}>
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Image
            source={require('./assets/logos.png')}
            style={{ width: 250, height: 150, borderRadius: 5 }}
            resizeMode="contain"
          />
        </View>
      </View>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />

        {/* Custom Exit drawer item */}
        <DrawerItem
          label="Exits"
          icon={({ color, size }) => (
            <Ionicons name="exit" size={size} color={color} />
          )}
          onPress={() => {
            Alert.alert(
              'Confirm Sign Out',
              'Are you sure you want to sign out?',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Sign Out',
                  style: 'destructive',
                  onPress: () => {
                    signOut(navigation);
                  },
                },
              ],
            );
          }}
        />
      </DrawerContentScrollView>
    </View>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Welcome homes</Text>
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate('Register')}
      />
      <Button
        title="Go to Login"
        onPress={() => navigation.navigate('Login')}
      />
      <Button
        title="Go to Home"
        onPress={() => navigation.navigate('HomeScreens')}
      />
      <Button
        title="Go to Add"
        onPress={() => navigation.navigate('AddItemScreen')}
      />
    </View>
  );
}

export default function App() {
  // const isDarkMode = useColorScheme() === 'dark';
  const [appReady, setAppReady] = useState(false);

  // const onLayoutRootView = useCallback(async () => {
  //   if (fontsLoaded && appReady) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [fontsLoaded, appReady]);
  useEffect(() => {
    async function prepare() {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppReady(true);
      }
    }
    prepare();
  }, []);
  // if (!fontsLoaded) return null;

  const signedOut = async navigation => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      navigation && navigation.navigate('Login');
    } catch (err) {
      console.error('Error signing out', err);
      Alert.alert('Sign out failed', 'Please try again.');
    }
  };
  return (
    // <NavigationContainer>
    //   <Stack.Navigator initialRouteName="Home">
    //     <Stack.Screen name="Home" component={HomeScreen} />
    //     <Stack.Screen name="Register" component={Register} />
    //     <Stack.Screen name="Login" component={Login} />
    //     <Stack.Screen name="HomeScreens" component={HomeScreens} />
    //     <Stack.Screen name="ADCA" component={ADCA} />
    //     <Stack.Screen name="AddItemScreen" component={AddItemScreen} />
    //     <Stack.Screen name="ADJP" component={ADJP} />
    //     <Stack.Screen name="ADPP" component={ADPP} />
    //     <Stack.Screen name="DCA2" component={DCA2} />
    //     <Stack.Screen name="DCAProgram" component={DCAProgram} />
    //     <Stack.Screen name="DMO" component={DMO} />
    //     <Stack.Screen name="HDCA" component={HDCA} />
    //     <Stack.Screen name="HDFD" component={HDFD} />
    //   </Stack.Navigator>
    // </NavigationContainer>

    <View style={{ flex: 1 }}>
      {!appReady ? (
        <Image
          source={require('./assets/logos.png')}
          style={styles.bgImage}
          resizeMode="contain"
        />
      ) : (
        <NavigationContainer>
          <Drawer.Navigator
            drawerContent={props => (
              <CustomDrawerContent {...props} signOut={signedOut} />
            )}
            screenOptions={{
              drawerPosition: 'left',
              drawerType: 'slide',
              headerShown: true,
            }}
          >
            <Drawer.Screen
              name="HomeStack"
              // component={HomeStack}
              options={{
                title: 'Home',
                headerShown: false,
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="home" size={size} color={color} />
                ),
              }}
            >
              {props => (
                <HomeStack
                  {...props}
                  // fontsLoaded={fontsLoaded}
                  // onLayoutRootView={onLayoutRootView}
                  appReady={appReady}
                />
              )}
            </Drawer.Screen>
            <Drawer.Screen
              name="Register"
              component={Register}
              options={({ navigation }) => ({
                title: 'Register',
                headerLeft: () => (
                  <Ionicons
                    name="arrow-back"
                    size={30}
                    color="#020202ff"
                    style={{ marginLeft: 15 }}
                    onPress={() => navigation.navigate('HomeStack')}
                  />
                ),
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="create" size={size} color={color} />
                ),
              })}
            />
            <Drawer.Screen
              name="Login"
              component={Login} // use the actual Login component
              options={({ navigation }) => ({
                title: 'Login',
                headerLeft: () => (
                  <Ionicons
                    name="arrow-back"
                    size={30}
                    color="#020202ff"
                    style={{ marginLeft: 15 }}
                    onPress={() => navigation.navigate('HomeStack')}
                  />
                ),
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="log-in" size={size} color={color} />
                ),
              })}
            />
            <Drawer.Screen
              name="AddItemScreen"
              component={AddItemScreen}
              options={({ navigation }) => ({
                title: 'Add Course',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
                headerShown: true,
                headerLeft: () => (
                  <Ionicons
                    name="arrow-back"
                    size={30}
                    color="#020202ff"
                    style={{ marginLeft: 15 }}
                    onPress={() => navigation.navigate('HomeStack')}
                  />
                ),
                drawerIcon: ({ color, size }) => (
                  <Ionicons name="person" size={size} color={color} />
                ),
              })}
            />
            <Drawer.Screen
              name="DCAProgram"
              component={DCAProgram}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'DCA Program',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-Bold.ttf',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="ADCA"
              component={ADCA}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'ADCA Courses',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="ADJP"
              component={ADJP}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'ADJP Courses',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="ADPP"
              component={ADPP}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'ADPP Courses',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="DCA2"
              component={DCA2}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'DCA Tally',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="DMO"
              component={DMO}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'DMO MS-Office',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="HDCA"
              component={HDCA}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'HDCA MS-Office',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
            <Drawer.Screen
              name="HDFD"
              component={HDFD}
              options={{
                drawerItemStyle: { height: 0 },
                title: 'HDFD MS-Office',
                headerTitleStyle: {
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 20,
                  color: '#066e03',
                },
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    flex: 1,
    marginStart: 10,
    flexDirection: 'row',
    marginVertical: 10,
  },
  title: {
    width: 450,
    fontSize: 22,
    marginStart: 10,
    color: '#066e03ff',
    fontFamily: 'FiraSans-Bold',
    letterSpacing: 2,
    textAlign: 'left',
    fontStyle: 'normal',
  },
  button: { marginVertical: 8 },
  bgImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});

// screens/ADJP_Screen.js
import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

export default function ADJP() {
  // const [appReady, setAppReady] = useState(false);
  // const [fontsLoaded] = useFonts({
  //   FiraSans_400Regular,
  //   FiraSans_500Medium,
  //   FiraSans_600SemiBold,
  //   FiraSans_700Bold,
  // });

  // useEffect(() => {
  //   SplashScreen.preventAutoHideAsync().catch(() => {});
  // }, []);

  // useEffect(() => {
  //   async function prepare() {
  //     try {
  //       // simulate any startup work
  //       await new Promise(res => setTimeout(res, 200));
  //     } catch (e) {
  //       console.warn(e);
  //     } finally {
  //       setAppReady(true);
  //     }
  //   }
  //   prepare();
  // }, []);

  // const onLayoutRootView = useCallback(async () => {
  //   if (appReady && fontsLoaded) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [appReady, fontsLoaded]);

  // Content arrays for mapping
  const cLanguageItems = [
    'Data Types',
    'Operators',
    'Expressions',
    'Conditional Compilation',
    'Looping & Branching',
    'Arrays',
    'Functions',
    'Storage Classes',
    'Structures and Unions',
    'Pointers',
    'Dynamic Memory Allocation',
    'File Handling',
    'Linked Lists',
    'Double Linked List - Circular Linked List',
    'Bit Manipulation',
    'Introduction to Data Structure',
  ];

  const oopsCppItems = [
    'Introduction to OOPS',
    'Input & Output Streams',
    'Classes & Objects',
    'Member Functions',
    'Function Overloading',
    'Friend Functions & Classes',
    'Operator Overloading',
    'Constructor & Destructor',
    'Inheritance',
    'Polymorphism',
    'File handling using Stream Classes',
    'Instance',
    'Templates',
  ];

  const htmlItems = [
    'Tags',
    'Links - Anchors',
    'Adding Pictures',
    'Lists - Tables - Frames',
    'Forms - Menu Controls',
  ];

  const css3Items = [
    'Syntax - Id, Class, Tag Styling',
    'Using Text - Fonts - Links - Lists and Tables',
    'Box Model - Text Effects - Transition - Animations',
  ];

  const javaItems = [
    'Data Types',
    'Arrays',
    'Functions',
    'Classes',
    'Methods',
    'Inheritance',
    'Polymorphism',
    'Interfaces',
    'Packages',
    'Garbage Collection',
    'Exception Handling',
    'Data Structures',
    'Collection',
    'Generics',
    'File Streams',
    'Serialization',
    'Multi Threading',
    'Networking',
    'Socket Programming',
    'JDBC',
    'JFC / Swing',
  ];

  const projectItems = [
    'Students will develop web based applications like online reservation, online share trading, live website, etc.',
    'Students will be in a position to create java components for the internet.',
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titles}>ADJP</Text>
        <Text style={styles.subsHeading}>( C , C++ , JAVA , HTML , CSS)</Text>
        <Text style={styles.subtitle}>
          Advanced Diploma in Java Programming
        </Text>
        <Text style={styles.meta}>Duration: 📅 4 Months  💰 Rs. 25,800/-</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>

        <Text style={styles.subSection}>"C" LANGUAGE</Text>
        {cLanguageItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>OOPS USING C++</Text>
        {oopsCppItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>HTML</Text>
        {htmlItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>CSS3</Text>
        {css3Items.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>JAVA</Text>
        {javaItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PROJECT</Text>
        <Text style={styles.para}>
          Students will develop web based applications like online reservation,
          online share trading, live website, etc., and will be in a position to
          create Java components for the internet.
        </Text>

        {projectItems.map((p, i) => (
          <Text key={i} style={styles.bullet}>
            • {p}
          </Text>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#fff',
  },

  titles: {
    fontSize: 34,
    color: '#066e03',
    fontFamily: 'FiraSans-Bold',
    textAlign: 'left',
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 14,
    fontStyle: 'italic',
    color: 'black',
  },

  mainHeading: {
    fontSize: 22,
    fontFamily: 'FiraSans-Bold',
    color: '#066e03',
    marginBottom: 6,
  },

  subHeading: {
    fontSize: 16,
    color: '#444',
    fontFamily: 'FiraSans-Bold',
    marginBottom: 4,
  },
  subsHeading: {
    fontSize: 26,
    color: '#444',
    fontFamily: 'FiraSans-Regular',
    marginBottom: 4,
  },

  info: {
    fontSize: 15,
    color: '#000',
    marginBottom: 10,
    fontFamily: 'FiraSans-Regular',
  },

  divider: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginVertical: 12,
  },

  sectionTitle: {
    fontSize: 18,
    color: '#066e03',
    fontFamily: 'FiraSans-Bold',
    marginBottom: 6,
  },

  para: {
    fontSize: 15,
    color: '#333',
    fontFamily: 'FiraSans-Regular',
    marginBottom: 6,
    lineHeight: 22,
  },

  subSection: {
    fontSize: 16,
    fontFamily: 'FiraSans-SemiBold',
    marginTop: 4,
    marginBottom: 4,
    color: '#000',
  },

  subMini: {
    fontSize: 15,
    fontFamily: 'FiraSans-Regular',
    marginTop: 6,
    marginBottom: 4,
  },

  bullet: {
    fontSize: 15,
    paddingLeft: 12,
    marginBottom: 3,
    lineHeight: 22,
    fontFamily: 'FiraSans-Regular',
  },
  bullet1: {
    textAlignVertical: 'center',
    fontSize: 15,
    paddingLeft: 12,
    marginBottom: 53,
    lineHeight: 22,
    fontFamily: 'FiraSans-Regular',
  },
  flex: { flex: 1, backgroundColor: '#fff' },
  bgImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    // ensure content appears above the background image
    zIndex: 10,
  },
  container: {
    padding: 20,
    paddingTop: 40,
  },
  subsHeading: {
    fontSize: 26,
    color: '#444',
    fontFamily: 'FiraSans-Medium',
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    color: '#066e03',
    fontWeight: '700',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
  },
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
    marginTop: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
});

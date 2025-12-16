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
// import {
//   useFonts,
//   FiraSans_400Regular,
//   FiraSans_500Medium,
//   FiraSans_600SemiBold,
//   FiraSans_700Bold,
// } from '@expo-google-fonts/fira-sans';
// import * as SplashScreen from "expo-splash-screen";

// ADCA screen using the exact content you provided.
// Save as screens/ADCA_Screen.js and import into your navigator.

export default function ADCA_Screen() {
  const [appReady, setAppReady] = useState(false);
  // const [fontsLoaded] = useFonts({
  //   FiraSans_400Regular,
  //   FiraSans_500Medium,
  //   FiraSans_600SemiBold,
  //   FiraSans_700Bold,
  // });

  // const onLayoutRootView = useCallback(async () => {
  //   if (fontsLoaded) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [fontsLoaded]);

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          ADCA – Advanced Diploma in Computer Application
        </Text>
        <Text style={styles.subsHeading}>( C , C++ , JAVA , Python)</Text>
        <Text style={styles.meta}>Duration:📅 6 Months </Text>
        <Text style={styles.meta}>Fee: 💰 Rs. 34,800/-</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>OBJECTIVE</Text>
        <Text style={styles.para}>
          This course aims to provide a comprehensive understanding of
          programming by leveraging the strengths of both Java and Python.
          Students will gain proficiency in core programming principles,
          including object-oriented programming, data structures, and
          algorithms, equipping them with the skills needed for various tech
          careers.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>TARGET AUDIENCE</Text>
        <Text style={styles.para}>Students</Text>
        <Text style={styles.para}>Career changers</Text>
        <Text style={styles.para}>
          Individuals looking to pursue a career in tech
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PREREQUISITES</Text>
        <Text style={styles.para}>
          No prior coding experience is required. This course is designed for
          beginners and covers fundamental concepts from the ground up.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>
        <Text style={[styles.subSection, { marginTop: 8 }]}>
          I. PROGRAMMING LANGUAGE
        </Text>

        <Text style={styles.subSection}>C LANGUAGE</Text>
        {[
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
          'Double Linked List / Circular Linked List',
          'Bit Manipulation',
          'Introduction to Data Structure',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>OOPS USING C++</Text>
        {[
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
          'File Handling using Stream Classes',
          'Instance',
          'Templates',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>JAVA</Text>
        {[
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
          'Multi-threading',
          'Networking',
          'Socket Programming',
          'JDBC',
          'JFC / Swing',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>PYTHON</Text>
        {[
          'Introduction to Python',
          'History',
          'Features',
          'Working with Python',
          'Basic Syntax',
          'Variables',
          'Data Types',
          'Operators and Expressions',
          'Conditional Statements: If – Else',
          'Nested If–Else',
          'Looping: For – While',
          'Nested Loops',
          'Control Statements',
          'Break, Continue, Pass',
          'String Manipulation',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Lists</Text>
          {[
            'Introduction',
            'Accessing list items',
            'Operations',
            'Working with lists',
            'Functions and methods',
          ].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Tuples</Text>
          {[
            'Introduction',
            'Accessing tuple items',
            'Operations',
            'Tuple functions',
          ].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Dictionaries</Text>
          {[
            'Introduction',
            'Accessing values',
            'Working with dictionaries',
            'Properties',
            'Functions',
            'Defining a function',
            'Calling a function',
            'Types of functions',
            'Function arguments',
            'Anonymous functions',
            'Global and local variables',
          ].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Modules & Packages</Text>
          {[
            'Importing modules',
            'Math module',
            'Random module',
            'Composition',
            'Input/Output',
            'Opening and closing files',
            'Reading/writing files',
          ].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Exception Handling</Text>
          {['Exception', 'Try–Except', 'Else', 'Finally'].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>OOP in Python</Text>
          {[
            'Classes & Objects',
            'Attributes',
            'Inheritance',
            'Overloading',
            'Overriding',
            'Data hiding',
            'Polymorphism',
            'Data Structure',
          ].map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.sectionSpacer} />

        <Text style={styles.sectionTitle}>ADVANCED PYTHON PROGRAMMING</Text>
        {[
          'MySQL Database Access',
          'GUI Programming (Tkinter)',
          'Image Processing with Python using Pillow & OpenCV',
          'Web Scraping',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PROJECT</Text>
        <Text style={styles.para}>Students will develop projects such as:</Text>
        {[
          'Calculator App',
          'To-Do List Application',
          'Student Management System',
          'Number Guessing Game',
          'Chat Application',
          'Online Quiz System',
          'Expense Tracker',
          'Java or Python-based projects',
        ].map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  bgImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.06,
  },
  overlay: {
    flex: 1,
    zIndex: 10,
  },
  subsHeading: {
    fontSize: 26,
    color: '#444',
    fontFamily: 'FiraSans-Medium',
    marginBottom: 4,
  },
  container: {
    padding: 18,
    paddingBottom: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#066e03',
    fontFamily: 'FiraSans-Bold',
  },
  meta: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
    fontFamily: 'FiraSans-Regular',
  },
  divider: {
    borderBottomWidth: 1,
    borderColor: '#eee',
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#066e03',
    fontFamily: 'FiraSans-Bold',
    marginBottom: 6,
  },
  para: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'FiraSans-Regular',
    marginBottom: 6,
    lineHeight: 20,
  },
  subSection: {
    fontSize: 15,
    fontFamily: 'FiraSans-SemiBold',
    marginTop: 8,
    marginBottom: 6,
    color: '#000',
  },
  subSectionBlock: {
    marginTop: 6,
    marginBottom: 6,
  },
  bullet: {
    fontSize: 14,
    paddingLeft: 8,
    marginBottom: 4,
    lineHeight: 20,
    fontFamily: 'FiraSans-Regular',
  },
  sectionSpacer: {
    height: 8,
  },
});

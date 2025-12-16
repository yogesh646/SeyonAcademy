// screens/ADPP_Screen.js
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

export default function ADPP() {
  const pythonCore = [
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
  ];

  const listsItems = [
    'Introduction',
    'Accessing list items',
    'Operations',
    'Working with lists',
    'Functions and methods',
  ];

  const tuplesItems = [
    'Introduction',
    'Accessing tuple items',
    'Operations',
    'Tuple functions',
  ];

  const dictItems = [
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
  ];

  const modulesPackages = [
    'Importing modules',
    'Math module',
    'Random module',
    'Packages & Composition',
    'Input/Output',
    'Opening and closing files',
    'Reading/writing files',
  ];

  const exceptionHandling = ['Exception', 'Try–Except', 'Else', 'Finally'];

  const oopPython = [
    'Classes & Objects',
    'Attributes',
    'Inheritance',
    'Overloading',
    'Overriding',
    'Data hiding',
    'Polymorphism',
    'Data Structure',
  ];

  const advancedPython = [
    'MySQL Database Access',
    'GUI Programming (Tkinter)',
    'Image Processing with Python using Pillow & OpenCV',
    'Web Scraping',
  ];

  const projects = [
    'Calculator App',
    'To-Do List Application',
    'Student Management System',
    'Number Guessing Game',
    'Chat Application',
    'Online Quiz System',
    'Expense Tracker',
    'Java or Python-based projects',
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.titles}>ADPP</Text>
        <Text style={styles.subsHeading}>( C , C++ , Python , HTML , CSS)</Text>
        <Text style={styles.subtitle}>
          Advanced Diploma in Python Programming
        </Text>
        <Text style={styles.mainHeading}>📅 6 Months  💰 Rs. 25,800/-</Text>

        <View style={styles.divider} />

        {/* Core content */}
        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>

        <Text style={styles.subSection}>"C" LANGUAGE</Text>
        <Text style={styles.para}>
          Data Types - Operators - Expressions - Conditional Compilation -
          Looping & Branching - Arrays - Functions - Storage Classes -
          Structures and Unions - Pointers - Dynamic Memory Allocation - File
          Handling - Linked Lists - Double Linked List - Circular Linked List -
          Bit Manipulation - Introduction to Data Structure.
        </Text>

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>OOPS USING C++</Text>
        <Text style={styles.para}>
          Introduction to OOPS - Input & Output Streams - Classes & Objects -
          Member Functions - Function Overloading - Friend Functions & Classes -
          Operator Overloading - Constructor & Destructor - Inheritance -
          Polymorphism - File handling using Stream Classes - Instance -
          Templates.
        </Text>

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>PYTHON</Text>
        {pythonCore.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Lists</Text>
          {listsItems.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Tuples</Text>
          {tuplesItems.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Dictionaries</Text>
          {dictItems.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Modules & Packages</Text>
          {modulesPackages.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>Exception Handling</Text>
          {exceptionHandling.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.subSectionBlock}>
          <Text style={styles.subSection}>OOP in Python</Text>
          {oopPython.map((t, i) => (
            <Text key={i} style={styles.bullet}>
              • {t}
            </Text>
          ))}
        </View>

        <View style={styles.sectionSpacer} />

        <Text style={styles.sectionTitle}>ADVANCED PYTHON PROGRAMMING</Text>
        {advancedPython.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PROJECT</Text>
        <Text style={styles.para}>Students will develop projects such as:</Text>
        {projects.map((t, i) => (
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
    fontFamily: 'FiraSans-Medium',
    marginBottom: 4,
  },
  subsHeading: {
    fontSize: 26,
    color: '#444',
    fontFamily: 'FiraSans-Medium',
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
    fontFamily: 'FiraSans-Medium',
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
  title: {
    fontSize: 28,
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

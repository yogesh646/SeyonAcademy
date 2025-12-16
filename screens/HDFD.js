// screens/HDFD_Screen.js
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

export default function HDFD() {
  const cLanguage = [
    'Data Types',
    'Operators',
    'Expressions',
    'Conditional Compilation',
    'Looping & Branching',
    'Arrays',
    'Functions',
    'Storage Classes',
    'Structures & Unions',
    'Pointers',
    'Dynamic Memory Allocation',
    'File Handling',
    'Linked Lists',
    'Bit Manipulation',
    'Introduction to Data Structure',
  ];

  const oopsCpp = [
    'Introduction to OOPS',
    'Input & Output Streams',
    'Classes & Objects',
    'Member Functions',
    'Function Overloading',
    'Operator Overloading',
    'Constructor & Destructor',
    'Inheritance',
    'Polymorphism',
    'File handling using Stream Classes',
    'Templates',
  ];

  const javaItems = [
    'Data Types',
    'Arrays',
    'Functions',
    'Classes & Methods',
    'Inheritance',
    'Polymorphism',
    'Interfaces',
    'Packages',
    'Exception Handling',
    'Collections & Generics',
    'File Streams & Serialization',
    'Multithreading',
    'Networking & Socket Programming',
    'JDBC / Swing',
  ];

  const pythonCore = [
    'Introduction to Python',
    'Basic Syntax, Variables, Data Types',
    'Operators and Expressions',
    'Control Flow: If / For / While',
    'Strings, Lists, Tuples, Dictionaries',
    'Functions & Modules',
    'File I/O',
    'Exception Handling',
    'OOP: Classes, Inheritance, Polymorphism',
    'Data Structures',
  ];

  const frontendHtml = [
    'HTML Basics & New Elements',
    'Canvas & Multimedia',
    'Form Elements & Semantic HTML',
  ];
  const frontendCss = [
    'Syntax, Id, Class, Tag Styling',
    'Text & Fonts, Links, Lists & Tables',
    'Box Model, Text Effects, Transitions, Animations',
  ];
  const bootstrap = [
    'Responsive layouts',
    'Grid system',
    'Bootstrap components & forms',
  ];

  const advancedPython = [
    'MySQL Database Access',
    'GUI (Tkinter) - optional',
    'Image Processing (Pillow & OpenCV)',
    'Web Scraping',
  ];

  const backendFrameworks = [
    'Django: Models, Views, Templates, ORM, REST API',
    'Spring: Core, MVC, REST, Dependency Injection',
    'MongoDB: Collections, CRUD, Indexing',
    'API design, JSON, Authentication, Deployment',
  ];

  const projects = [
    'Full-stack web application (Front + Back + DB)',
    'REST API with authentication',
    'CRUD applications, small SaaS-type projects',
    'Two projects using C/C++ and Python (as per brochure)',
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.titles}>HDFD PROGRAMMING</Text>
        <Text style={styles.subtitle}>
          Honours Diploma in Full Stack Developer
        </Text>
        <Text style={styles.mainHeading}>📅 1 Year  💰 Rs. 64,800/-</Text>

        <Text style={styles.para}>
          • Students must do two projects using C/C++ and Python.
        </Text>

        <View style={styles.divider} />

        {/* Objective / Target / Prereq / Overview */}
        <Text style={styles.sectionTitle}>OBJECTIVE</Text>
        <Text style={styles.para}>
          After completing the program, you will be eligible for a variety of
          career opportunities as a Front-End developer, Back-End developer or
          Full-Stack developer. Build real web applications, REST APIs, and
          deploy projects to cloud environments.
        </Text>

        <Text style={styles.sectionTitle}>TARGET AUDIENCE</Text>
        <Text style={styles.para}>
          School Final / Diploma / Graduates / Engineering Students
        </Text>

        <Text style={styles.sectionTitle}>PREREQUISITES</Text>
        <Text style={styles.para}>
          No prior Computer knowledge is required.
        </Text>

        <Text style={styles.sectionTitle}>OVERVIEW</Text>
        <Text style={styles.para}>
          This course is designed for beginners to specialize in programming
          skills with projects and building full web applications. You will
          learn front-end technologies, server-side programming, databases and
          deployment. Upon completion you are job-ready for campus placements.
        </Text>

        <View style={styles.divider} />

        {/* Course coverage */}
        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>
        <Text style={styles.subSection}>I. PROGRAMMING LANGUAGE</Text>

        <Text style={styles.subSection}>C LANGUAGE</Text>
        {cLanguage.map((t, i) => (
          <Text key={`c-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>OOPS USING C++</Text>
        {oopsCpp.map((t, i) => (
          <Text key={`o-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>JAVA</Text>
        {javaItems.map((t, i) => (
          <Text key={`j-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.sectionSpacer} />

        <Text style={styles.subSection}>PYTHON</Text>
        {pythonCore.map((t, i) => (
          <Text key={`py-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.subSection}>II. FRONT-END LANGUAGE & LIBRARY</Text>

        <Text style={styles.subMini}>HTML5</Text>
        {frontendHtml.map((t, i) => (
          <Text key={`html-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>CSS3</Text>
        {frontendCss.map((t, i) => (
          <Text key={`css-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>BOOTSTRAP</Text>
        {bootstrap.map((t, i) => (
          <Text key={`bs-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>ADVANCED PYTHON & BACKEND</Text>
        {advancedPython.map((t, i) => (
          <Text key={`apy-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={[styles.subSection, { marginTop: 8 }]}>
          BACKEND FRAMEWORKS
        </Text>
        {backendFrameworks.map((t, i) => (
          <Text key={`bf-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PROJECT</Text>
        <Text style={styles.para}>
          Students will build real projects and will be guided to deploy them.
          Example projects:
        </Text>
        {projects.map((t, i) => (
          <Text key={`proj-${i}`} style={styles.bullet}>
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

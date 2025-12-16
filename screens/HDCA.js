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

export default function HDCA() {
  const windowsItems = [
    'Computer Fundamentals',
    'Introduction to OS/GUI',
    'Wordpad',
    'Notepad',
    'Paintbrush',
    'Windows Explorer',
    'Control Panel',
  ];

  const wordItems = [
    'Creating Text and Documents',
    'Indexes and Tables',
    'Embedding Picture',
    'Table Manipulation',
    'Mail Merge',
    'Macro',
  ];

  const excelItems = [
    'Formatting Cells',
    'Charts',
    'Pivot Table',
    'Data Table',
    'Forms',
    'Scenarios',
    'Goal Seek',
    'Macros and Module',
  ];

  const pptItems = [
    'Creating Presentations',
    'OLE',
    'Enhancing Presentation',
    'Adding Audio & Video',
    'Special Effects',
  ];

  const internetItems = [
    'Creating E-mail ID',
    'Receiving & Sending E-mail',
    'Chatting',
    'Locating Information',
    'Downloading',
  ];

  const htmlItems = [
    'HTML Basics',
    'New Elements',
    'Canvas',
    'Multimedia',
    'Form Elements',
    'Semantic',
  ];

  const cssItems = [
    'Syntax - Id, Class, Tag Styling',
    'Using Text - Fonts - Links',
    'Lists and Tables',
    'Box Model',
    'Text Effects',
    'Transition',
    'Animations',
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.titles}>HDCA PROGRAMMING</Text>
        <Text style={styles.subtitle}>
          Honours Diploma in Computer Application
        </Text>
        <Text style={styles.mainHeading}>📅 1 Year  💰 Rs. 49,500/-</Text>

        <Text style={styles.para}>
          • Students must do two projects using C/C++ and Python.
        </Text>

        <View style={styles.divider} />

        {/* Objective */}
        <Text style={styles.sectionTitle}>OBJECTIVE</Text>
        <Text style={styles.para}>
          Upon completion of this course, the participant acquires the advantage
          in choosing his / her career as an Application Programmer. Create
          applications using object oriented programming concepts such as
          inheritance, polymorphism and virtual functions.
        </Text>

        {/* Target Audience */}
        <Text style={styles.sectionTitle}>TARGET AUDIENCE</Text>
        <Text style={styles.para}>
          School final students / Graduates / Students pursuing a career in
          Computer.
        </Text>

        {/* Prerequisites */}
        <Text style={styles.sectionTitle}>PREREQUISITES</Text>
        <Text style={styles.para}>
          No prior Computer knowledge is required.
        </Text>

        {/* Overview */}
        <Text style={styles.sectionTitle}>OVERVIEW</Text>
        <Text style={styles.para}>
          This course has been tailor made as per the software industry
          requirement. It is a stepping stone for those who aspire to be a
          software professional.
        </Text>

        <View style={styles.divider} />

        {/* Course Coverage */}
        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>
        <Text style={styles.subSection}>I. END-USER APPLICATION</Text>

        {/* Windows */}
        <Text style={styles.subSection}>WINDOWS</Text>
        {windowsItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        {/* MS Office */}
        <Text style={styles.subSection}>MS OFFICE</Text>

        <Text style={styles.subMini}>Word</Text>
        {wordItems.map((t, i) => (
          <Text key={`word-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>Excel</Text>
        {excelItems.map((t, i) => (
          <Text key={`excel-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>PowerPoint</Text>
        {pptItems.map((t, i) => (
          <Text key={`ppt-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        {/* Internet */}
        <Text style={styles.subSection}>INTERNET</Text>
        {internetItems.map((t, i) => (
          <Text key={`internet-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        {/* Front-end Language & Library */}
        <Text style={styles.subSection}>II. FRONT-END LANGUAGE & LIBRARY</Text>

        <Text style={styles.subMini}>HTML5</Text>
        {htmlItems.map((t, i) => (
          <Text key={`html-${i}`} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>CSS3</Text>
        {cssItems.map((t, i) => (
          <Text key={`css-${i}`} style={styles.bullet}>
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

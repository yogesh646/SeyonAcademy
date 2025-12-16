import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
// SplashScreen.preventAutoHideAsync();
export default function DCAProgram() {
  const [appReady, setAppReady] = useState(false);

  // const onLayoutRootView = useCallback(async () => {
  //   if (appReady) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [appReady]);
  // useEffect(() => {
  //   async function prepare() {
  //     try {
  //       await new Promise((resolve) => setTimeout(resolve, 1000));
  //     } catch (e) {
  //       console.warn(e);
  //     } finally {
  //       setAppReady(true);
  //     }
  //   }
  //   prepare();
  // }, []);

  return (
    <SafeAreaView style={styles.flex}>
      <StatusBar barStyle="dark-content" />
      {appReady ? (
        <Image
          source={require('../assets/java.png')}
          style={styles.bgImage}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.overlay}>
          <ScrollView style={styles.container}>
            <Text style={styles.mainHeading}>DCA PROGRAMMING</Text>
            <Text style={styles.subHeading}>
              Diploma in Computer Application
            </Text>
            <Text style={styles.subsHeading}>
              (MS- Office , C , C++ , Python)
            </Text>
            <Text style={styles.info}>📅 6 Months  💰 Rs. 25,800/-</Text>

            <View style={styles.divider} />

            {/* Sections */}
            <Text style={styles.sectionTitle}>OBJECTIVE</Text>
            <Text style={styles.para}>
              Upon completion of this course the participant will have a
              thorough knowledge in Microsoft Office suite and can create
              applications using object-oriented concepts.
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>TARGET AUDIENCE</Text>
            <Text style={styles.para}>
              School Final / Diploma / B.Sc. / M.Sc. / BCA / MCA / Engineering
              Student
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>PREREQUISITES</Text>
            <Text style={styles.para}>
              No prior Computer knowledge is required.
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>OVERVIEW</Text>
            <Text style={styles.para}>
              This course provides participants with essential programming
              knowledge, the foundation required to enter the world of
              computers.
            </Text>

            <View style={styles.divider} />

            {/* Course Coverage */}
            <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>

            {/* END USER */}
            <Text style={styles.subSection}>END-USER APPLICATION</Text>
            <Text style={styles.bullet}>• Computer Fundamentals</Text>
            <Text style={styles.bullet}>• Introduction to OS / GUI</Text>
            <Text style={styles.bullet}>• Wordpad</Text>
            <Text style={styles.bullet}>• Notepad</Text>
            <Text style={styles.bullet}>• Paintbrush</Text>
            <Text style={styles.bullet}>• Windows Explorer</Text>
            <Text style={styles.bullet}>• Control Panel</Text>

            <View style={styles.divider} />

            {/* MS OFFICE */}
            <Text style={styles.subSection}>MS OFFICE</Text>

            <Text style={styles.subMini}>Word</Text>
            <Text style={styles.bullet}>• Creating Text and Documents</Text>
            <Text style={styles.bullet}>• Indexes and Tables</Text>
            <Text style={styles.bullet}>• Embedding Picture</Text>
            <Text style={styles.bullet}>• Table Manipulation</Text>
            <Text style={styles.bullet}>• Mail Merge</Text>
            <Text style={styles.bullet}>• Macros</Text>

            <Text style={styles.subMini}>Excel</Text>
            <Text style={styles.bullet}>• Formatting Cells</Text>
            <Text style={styles.bullet}>• Charts</Text>
            <Text style={styles.bullet}>• Pivot Table</Text>
            <Text style={styles.bullet}>• Data Table</Text>
            <Text style={styles.bullet}>• Forms / Scenarios</Text>
            <Text style={styles.bullet}>• Goal Seek</Text>
            <Text style={styles.bullet}>• Macros & Modules</Text>

            <Text style={styles.subMini}>PowerPoint</Text>
            <Text style={styles.bullet}>• Creating Presentations</Text>
            <Text style={styles.bullet}>• OLE</Text>
            <Text style={styles.bullet}>• Enhancing Presentation</Text>
            <Text style={styles.bullet}>• Adding Audio & Video</Text>
            <Text style={styles.bullet}>• Special Effects</Text>

            <View style={styles.divider} />

            {/* INTERNET */}
            <Text style={styles.subSection}>INTERNET</Text>
            <Text style={styles.bullet}>• Introduction to Internet</Text>
            <Text style={styles.bullet}>• www, http & E-mail</Text>
            <Text style={styles.bullet}>• Creating E-mail ID</Text>
            <Text style={styles.bullet}>• Sending / Receiving Emails</Text>
            <Text style={styles.bullet}>• Chatting / Browsing</Text>
            <Text style={styles.bullet}>• Downloading</Text>

            <View style={styles.divider} />

            {/* PROGRAMMING TOOL */}
            <Text style={styles.sectionTitle}>PROGRAMMING TOOL</Text>

            {/* ELECTIVE 1 – C */}
            <Text style={styles.subSection}>ELECTIVE – I (C LANGUAGE)</Text>
            <Text style={styles.bullet}>• Data Types / Operators</Text>
            <Text style={styles.bullet}>• Looping & Branching</Text>
            <Text style={styles.bullet}>• Arrays / Functions</Text>
            <Text style={styles.bullet}>• Structures / Unions</Text>
            <Text style={styles.bullet}>• Pointers / DMA</Text>
            <Text style={styles.bullet}>• File Handling</Text>
            <Text style={styles.bullet}>• Linked Lists</Text>
            <Text style={styles.bullet}>• Bit Manipulation</Text>

            {/* C++ */}
            <Text style={styles.subSection}>OOPS USING C++</Text>
            <Text style={styles.bullet}>• Classes & Objects</Text>
            <Text style={styles.bullet}>• Inheritance</Text>
            <Text style={styles.bullet}>• Polymorphism</Text>
            <Text style={styles.bullet}>• Friend Functions & Constructors</Text>
            <Text style={styles.bullet}>• File Handling</Text>

            <View style={styles.divider} />

            {/* PROJECT */}
            <Text style={styles.sectionTitle}>PROJECT</Text>
            <Text style={styles.para}>
              • Development of System / Graphical Utility Application
            </Text>

            <View style={styles.divider} />

            {/* ELECTIVE 2 */}
            <Text style={styles.sectionTitle}>ELECTIVE – II (PYTHON)</Text>

            <Text style={styles.bullet}>• Python Basics</Text>
            <Text style={styles.bullet}>
              • Strings / Lists / Tuples / Dictionaries
            </Text>
            <Text style={styles.bullet}>• Functions / Lambda / Modules</Text>
            <Text style={styles.bullet}>• File I/O</Text>
            <Text style={styles.bullet}>
              • OOPs – Class, Objects, Inheritance
            </Text>
            <Text style={styles.bullet}>• Exception Handling</Text>
            <Text style={styles.bullet}>• Data-Aided Access</Text>

            <View style={styles.divider} />

            {/* ADVANCED PYTHON */}
            <Text style={styles.sectionTitle}>ADVANCED PYTHON PROGRAMMING</Text>
            <Text style={styles.bullet}>• MySQL Database Access</Text>
            <Text style={styles.bullet}>• Tkinter GUI Programming</Text>
            <Text style={styles.bullet}>
              • Image Processing with Pillow & OpenCV
            </Text>
            <Text style={styles.bullet1}>• Web Scraping</Text>
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 24,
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
    fontFamily: 'FiraSans-BoldItalic',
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
    fontFamily: 'FiraSans-Bold',
    marginBottom: 4,
  },

  info: {
    fontSize: 15,
    color: '#000',
    marginBottom: 10,
    fontFamily: 'FiraSans_400Regular',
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
    fontFamily: 'FiraSans-Bold',
    marginTop: 4,
    marginBottom: 4,
    color: '#000',
  },

  subMini: {
    fontSize: 15,
    fontFamily: 'FiraSans-Bold',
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

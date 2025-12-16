import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import SlideButton from '../components/SlideButton';

export default function HomeScreens({ navigation }) {
  const [students, setStudents] = useState([]);

  const courses = [
    { title: 'DMO', sub: 'Diplomo in Microsoft Office' },
    { title: 'DCA 1', sub: 'Diplomo in Computer Application Programming' },
    { title: 'DCA 2', sub: 'Diplomo in Computer Application Tally' },
    { title: 'ADPP', sub: 'Advance Diplomo in Python Programming' },
    { title: 'ADJP', sub: 'Advance Diplomo in Java Programming' },
    { title: 'ADCA', sub: 'Advance Diplomo in Computer Application' },
    { title: 'HDCA', sub: 'Honors Diplomo in Computer Application' },
    { title: 'HDFD', sub: 'Honors Diplomo in Full Stack Development' },
  ];
  const screenMap = {
    DMO: 'DMO', // when you navigate('DMO'), make sure a 'DMO' screen exists in your navigator
    'DCA 1': 'DCAProgram',
    'DCA 2': 'DCA2',
    ADPP: 'ADPP',
    ADJP: 'ADJP',
    ADCA: 'ADCA',
    HDCA: 'HDCA',
    HDFD: 'HDFD',
  };
  const renderItem = ({ item }) => {
    // item.title is a string, safe to slice
    const shortLabel =
      item.title.length > 20 ? item.title.slice(0, 17) + '…' : item.title;
    const routeName = screenMap[item.title] || 'DCA2';
    return (
      <View style={styles.card}>
        {/* Example: show title/sub on the left, SlideButton on the right */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.courseTitle}>{item.title}</Text>
            {item.sub ? <Text style={styles.courseSub}>{item.sub}</Text> : null}
          </View>
          {/* <View style={styles.actionRow}>
            <SlideButton
              onSlidingSuccess={() => {
                navigation.navigate(routeName, { course: item });
              }}
              height={60}
              autoReset={true}
              title={item.title}
              sub={shortLabel}
            />
          </View> */}
          <View style={styles.actionRow}>
            <SlideButton
              title={item.title} // pass string
              sub={shortLabel} // optional: short label string
              onPress={() => {
                navigation.navigate(routeName, { course: item });
              }}
            />
          </View>
        </View>
      </View>
    );
  };
  return (
    <View style={{ flex: 1 }}>
      {/* <Image
        source={require("../assets/java.png")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.6, // <-- LIGHT WATERMARK EFFECT
          resizeMode: "cover",
        }}
      /> */}
      <View style={{ flex: 1, padding: 20 }}>
        <FlatList
          contentContainerStyle={{ padding: 16 }}
          data={courses}
          keyExtractor={item => item.title} // must return a string/id
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        />
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 SEYON ACADEMY</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  addStudentText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  //image
  imgcontainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  imgtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: 400,
    height: 400,
    borderRadius: 10,
    marginBottom: 20,
  },

  //footer
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '110%',
    backgroundColor: '#fff',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  footerText: {
    color: '#066e03',
    fontWeight: 'bold',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  card: {
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 26,
    marginBottom: 10,
    fontWeight: '600',
    color: '#066e03',
    maxWidth: 360,
  },
  courseSub: {
    fontSize: 15,
    marginBottom: 10,
    fontWeight: '600',
    color: '#0b0909ff',
    maxWidth: 360,
  },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-start' },
});

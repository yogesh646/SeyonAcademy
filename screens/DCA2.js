// screens/DCA_Tally_Screen.js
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

export default function DCA2() {
  // const [appReady, setAppReady] = useState(false);
  // const [fontsLoaded] = useFonts({
  //   FiraSans_400Regular,
  //   FiraSans_500Medium,
  //   FiraSans_600SemiBold,
  //   FiraSans_700Bold,
  // });

  const windowsItems = [
    'Computer Fundamentals',
    'Introduction to OS/GUI',
    'Wordpad',
    'Notepad',
    'Paintbrush',
    'Windows Explorer',
    'Control Panel',
  ];

  const msOfficeItems = [
    'Word: Creating Text & Documents, Indexes & Tables, Embedding Pictures, Table Manipulation, Mail Merge, Macros',
    'Excel: Formatting Cells, Charts, PivotTable, Data Table, Forms, Scenarios, Goal Seek, Macros & Modules',
    'PowerPoint: Creating Presentations, OLE, Enhancing Presentation, Adding Audio & Video, Special Effects',
  ];

  const internetItems = [
    'Introduction to Internet, www, http & E-mail',
    'Creating E-mail ID, Sending & Receiving Emails',
    'Chatting / Browsing / Downloading',
    'Locating Information',
  ];

  const tallyIntro = [
    'Introduction to TallyPrime: Principles of Accounting, Maintaining Company Data, F11/F12 Features, F1 Features',
    'Masters: Group-Ledger-Chart of Accounts-Stock Group-Stock Category-Unit of Measurement-Godown-Stock Item',
    'Tally Vouchers: Accounting & Inventory Vouchers',
    'Reports: Balance Sheet, P&L A/c, Ratio Analysis, Cash Flow, Fund Flow, Ageing Analysis',
  ];

  const advancedAccounting = [
    'Bill wise Details, Cost Centres & Cost Categories',
    'Voucher Classes and Cost Centre Classes',
    'Multiple Currencies, Bank Reconciliation',
    'Interest Calculation, Budgets & Scenario, Job Costing',
  ];

  const advancedInventory = [
    'Order Processing, Reorder Levels, Tracking Numbers',
    'Batch wise Details, Additional Cost Details, Bill of Materials, Price List',
    'Consolidation of Accounts, Tally Vault, Security Control',
    'Backup & Restore, Export/Import of Data, ODBC Compliance',
  ];

  const posAndOthers = [
    'Point of Sales: Predetermination of Invoice, Payment Modes, POS Sales Register',
    'Multi Language: Supporting OS, Transliteration & Phonetic Keyboard',
    'Goods & Service Tax (GST): Accounting of Purchase/Sales, Returns, GST Computation & Forms',
    'TDS & TCS: Entry, Calculator, Reports, e-Returns',
    'Payroll: Configuring Tally for Payroll, Payroll Masters, Recording Attendance, Payroll Vouchers and Reports',
  ];

  const addon = ['WhatsApp Connect', 'Import from Excel', 'Dashboard'];

  const projects = [
    'Financial Accounting System',
    'Inventory Control System',
    'Small business accounting projects built with Tally',
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.titles}>DCA - TALLY</Text>
        <Text style={styles.subtitle}>Diploma in Computer Application</Text>
        <Text style={styles.mainHeading}>📅 6 Months  💰 Rs. 25,800/-</Text>
        <View style={styles.divider} />
        {/* Top boxes: objective / target / prereq / overview */}
        <Text style={styles.sectionTitle}>OBJECTIVE</Text>
        <Text style={styles.para}>
          Upon completion of this course the participant will have a thorough
          knowledge in Microsoft Office suite and TallyPrime.
        </Text>

        <Text style={styles.sectionTitle}>TARGET AUDIENCE</Text>
        <Text style={styles.para}>
          School Final / Diploma / B.Com / M.Com / MBA
        </Text>

        <Text style={styles.sectionTitle}>PREREQUISITES</Text>
        <Text style={styles.para}>
          No prior Computer knowledge is required.
        </Text>

        <Text style={styles.sectionTitle}>OVERVIEW</Text>
        <Text style={styles.para}>
          This course provides the participant the knowledge of MS-Office and
          Accounting which is the basic requirement of any organisation.
        </Text>

        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>COURSE COVERAGE</Text>

        {/* End-user application */}
        <Text style={styles.subSection}>END-USER APPLICATION</Text>

        <Text style={styles.subMini}>WINDOWS</Text>
        {windowsItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.subMini}>MS OFFICE</Text>
        {msOfficeItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            {t}
          </Text>
        ))}

        <Text style={styles.subMini}>INTERNET</Text>
        {internetItems.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        {/* TallyPrime */}
        <Text style={styles.subSection}>TallyPrime</Text>
        {tallyIntro.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.sectionSpacer} />

        <Text style={styles.sectionTitle}>ADVANCED ACCOUNTING</Text>
        {advancedAccounting.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>
          ADVANCED INVENTORY & SYSTEM UTILITIES
        </Text>
        {advancedInventory.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>
          POINT OF SALES / MULTI LANGUAGE / GST / TDS & PAYROLL
        </Text>
        {posAndOthers.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>ADD-ON FEATURES</Text>
        {addon.map((t, i) => (
          <Text key={i} style={styles.bullet}>
            • {t}
          </Text>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>PROJECT</Text>
        <Text style={styles.para}>
          With our guidance, students will develop:
        </Text>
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

/* Styles follow the exact style structure you provided earlier */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#fff',
  },

  titles: {
    fontSize: 24,
    color: '#055802ff',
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

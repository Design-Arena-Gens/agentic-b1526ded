import { Document, Page, Text, View, StyleSheet, Font, pdf } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingBottom: 28,
    paddingHorizontal: 28,
    fontSize: 10,
    fontFamily: 'Helvetica'
  },
  title: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 4
  },
  subtitle: {
    color: '#6b7280',
    marginBottom: 10
  },
  section: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12
  },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 6
  },
  h2: {
    fontSize: 12,
    fontWeight: 700
  },
  chartType: {
    color: '#6b7280',
    fontSize: 9
  },
  colorKey: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 6
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    marginBottom: 4
  },
  swatch: {
    width: 8,
    height: 8,
    borderRadius: 2,
    marginRight: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb'
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 4
  },
  tr: {
    flexDirection: 'row'
  },
  th: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
    paddingVertical: 6,
    paddingHorizontal: 6,
    fontWeight: 700
  },
  td: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
    paddingVertical: 6,
    paddingHorizontal: 6
  },
  tdLast: {
    borderRightWidth: 0
  },
  note: {
    color: '#6b7280',
    marginTop: 6
  }
});

const formatEUR = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

const PDFDoc = () => {
  return (
    <Document title="Neptune Business Plan ? Piktochart Data Sheet" author="Neptune" producer="Neptune">
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Neptune Business Plan ? Piktochart Data Sheet</Text>
        <Text style={styles.subtitle}>PDF-ready layout with headings, tables, and chart suggestions</Text>

        {/* CAPEX Global */}
        <View style={styles.section}>
          <View style={styles.headingRow}>
            <Text style={styles.h2}>1?? CAPEX Global</Text>
            <Text style={styles.chartType}>Pie / Stacked Bar</Text>
          </View>
          <View style={styles.colorKey}>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#1f6feb' }]} /><Text>Industrial = Blue</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#2ea043' }]} /><Text>Maritime = Green</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#fb8c00' }]} /><Text>Digital = Orange</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#6e7781' }]} /><Text>Infra = Grey</Text></View>
          </View>
          <View style={styles.table}>
            <View style={styles.tr}>
              <Text style={[styles.th]}>Platform / Infrastructure</Text>
              <Text style={[styles.th, styles.tdLast]}>CAPEX (EUR)</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Industrial Platform</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(1200000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Maritime / Offshore</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(800000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Digital Campus</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(1500000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>General Infrastructure</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(300000000)}</Text>
            </View>
          </View>
          <Text style={styles.note}>Suggested visuals: overall distribution using Pie; CAPEX by platform and year with Stacked Bar.</Text>
        </View>

        {/* Revenue Model */}
        <View style={styles.section}>
          <View style={styles.headingRow}>
            <Text style={styles.h2}>2?? Revenue Model</Text>
            <Text style={styles.chartType}>Pie Chart</Text>
          </View>
          <View style={styles.colorKey}>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#7e5bef' }]} /><Text>Subscriptions = Purple</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#1abc9c' }]} /><Text>Services = Teal</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#fb8c00' }]} /><Text>Licensing = Orange</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#6e7781' }]} /><Text>Hardware/Infra = Grey</Text></View>
            <View style={styles.chip}><View style={[styles.swatch, { backgroundColor: '#1f6feb' }]} /><Text>Marketplace = Blue</Text></View>
          </View>
          <View style={styles.table}>
            <View style={styles.tr}>
              <Text style={[styles.th]}>Revenue Stream</Text>
              <Text style={[styles.th, styles.tdLast]}>FY Revenue (EUR)</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Platform Subscriptions</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(620000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Professional & Managed Services</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(340000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Digital Data Licensing</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(410000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Hardware / Infrastructure Leasing</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(210000000)}</Text>
            </View>
            <View style={styles.tr}>
              <Text style={styles.td}>Marketplace & Transaction Fees</Text>
              <Text style={[styles.td, styles.tdLast]}>{formatEUR(120000000)}</Text>
            </View>
          </View>
          <Text style={styles.note}>Suggested visual: Pie chart showing share by stream; optionally add a legend matching the color key.</Text>
        </View>
      </Page>
    </Document>
  );
};

export default async function handler(req, res) {
  try {
    const instance = pdf(<PDFDoc />);
    const buffer = await instance.toBuffer();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Neptune_Business_Plan_Data_Sheet.pdf"');
    res.status(200).send(Buffer.from(buffer));
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
}


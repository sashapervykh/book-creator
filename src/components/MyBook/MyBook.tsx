import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
});

// Create Document Component
export const MyBook = ({ puzzles }) => (
  <Document>
    {puzzles.map((elem, index) => (
      <Page size={{ width: 612, height: 792 }} style={{ padding: "60px" }}>
        <View
          style={{
            display: "flex",
            backgroundColor: "#ada7a7ff",
            height: "100%",
          }}
        >
          <Text
            style={{
              margin: "0px auto 20px auto",
              fontSize: "24px",
            }}
          >
            Puzzle {index + 1}
          </Text>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              width: "100%",
              gap: "3px",
              backgroundColor: "orange",
              border: "2px solid black",
              paddingRight: "4px",
              paddingLeft: "4px",
            }}
          >
            {"ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZ"
              .split("")
              .map((elem) => (
                <Text
                  style={{
                    fontSize: "18px",
                    width: "20px",
                    height: "20px",
                    backgroundColor: "blue",
                    textAlign: "center",
                  }}
                >
                  {elem}
                </Text>
              ))}
          </View>
        </View>
      </Page>
    ))}
  </Document>
);

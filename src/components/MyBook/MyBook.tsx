import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
import type { PuzzlesType } from "../../pages/PuzzlePage/PuzzlePage";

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
export const MyBook = ({ puzzles }: { puzzles: PuzzlesType[] }) => (
  <Document>
    {puzzles.map((puzzle, index) => (
      <Page size={{ width: 612, height: 792 }} style={{ padding: "60px" }}>
        <View
          style={{
            display: "flex",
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
              border: "2px solid black",
              padding: "4px",
            }}
          >
            {puzzle.grid.flat().map((elem) => (
              <Text
                style={{
                  fontSize: "18px",
                  width: "20px",
                  height: "20px",
                  textAlign: "center",
                }}
              >
                {elem.letter}
              </Text>
            ))}
          </View>
        </View>
      </Page>
    ))}
  </Document>
);

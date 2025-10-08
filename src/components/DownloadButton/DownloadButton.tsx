import { PDFDownloadLink } from "@react-pdf/renderer";
import { useAppSelector } from "../../hooks/reduxHooks";
import { MyBook } from "../MyBook/MyBook";

export function DownloadButton() {
  const { puzzles } = useAppSelector((state) => state.puzzleReducer);

  return (
    <>
      {puzzles.length > 0 && (
        <PDFDownloadLink
          key={JSON.stringify(puzzles)}
          document={<MyBook puzzles={puzzles} />}
          fileName="book.pdf"
        >
          {({ loading }) => (loading ? "Generating..." : "Download PDF")}
        </PDFDownloadLink>
      )}
    </>
  );
}

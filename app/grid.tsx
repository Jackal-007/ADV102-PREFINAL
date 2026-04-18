import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function GridScreen() {
  const [selectedNumber, setSelectedNumber] = useState(43);
  const [rows, setRows] = useState("");
  const [cols, setCols] = useState("");
  const [gridRows, setGridRows] = useState(10);
  const [gridCols, setGridCols] = useState(10);

  const isAdjacent = (number: number, selected: number, cols: number) => {
    const selectedRow = Math.floor(selected / cols);
    const selectedCol = selected % cols;
    const currentRow = Math.floor(number / cols);
    const currentCol = number % cols;

    const rowDiff = Math.abs(selectedRow - currentRow);
    const colDiff = Math.abs(selectedCol - currentCol);

    return rowDiff <= 1 && colDiff <= 1 && number !== selected;
  };

  const generateGrid = () => {
    const totalCells = gridRows * gridCols;
    const numbers = [];
    for (let i = 0; i < totalCells; i++) {
      numbers.push(i);
    }
    return numbers;
  };

  const handleRegenerate = () => {
    const newRows = parseInt(rows) || 10;
    const newCols = parseInt(cols) || 10;
    setGridRows(newRows);
    setGridCols(newCols);

    const maxNumber = newRows * newCols - 1;
    if (selectedNumber > maxNumber) {
      setSelectedNumber(Math.floor(maxNumber / 2));
    }
  };

  const handleNumberPress = (number: number) => {
    setSelectedNumber(number);
  };

  const numbers = generateGrid();
  const adjacentNumbers = numbers.filter((num) =>
    isAdjacent(num, selectedNumber, gridCols),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.grid}>
            {numbers.map((number) => {
              const isSelected = number === selectedNumber;
              const adjacent = isAdjacent(number, selectedNumber, gridCols);

              return (
                <TouchableOpacity
                  key={number}
                  style={[
                    styles.cell,
                    isSelected && styles.selectedCell,
                    adjacent && !isSelected && styles.adjacentCell,
                  ]}
                  onPress={() => handleNumberPress(number)}
                >
                  <Text
                    style={[
                      styles.cellText,
                      isSelected && styles.selectedCellText,
                    ]}
                  >
                    {number.toString().padStart(2, "0")}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoText}>selected = {selectedNumber}</Text>
            <Text style={styles.infoText}>{adjacentNumbers.join(", ")}</Text>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>
              Enter the number of Rows and Columns:
            </Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={rows}
                onChangeText={setRows}
                keyboardType="numeric"
                placeholder=""
                placeholderTextColor="#999"
              />
            </View>

            <TouchableOpacity
              style={styles.regenerateButton}
              onPress={handleRegenerate}
            >
              <Text style={styles.regenerateButtonText}>REGENERATE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#000",
  },
  cell: {
    width: "10%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  cellText: {
    fontSize: 12,
    color: "#000",
    textAlign: "center",
  },
  selectedCell: {
    backgroundColor: "#4CAF50",
  },
  selectedCellText: {
    color: "#fff",
    fontWeight: "bold",
  },
  adjacentCell: {
    backgroundColor: "#E8F5E9",
  },
  infoSection: {
    marginVertical: 20,
    padding: 0,
  },
  infoText: {
    fontSize: 16,
    color: "#000",
    marginVertical: 4,
  },
  inputSection: {
    marginTop: 10,
  },
  inputLabel: {
    fontSize: 16,
    color: "#000",
    marginBottom: 10,
  },
  inputWrapper: {
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 10,
    width: "100%",
    backgroundColor: "#fff",
    fontSize: 14,
  },
  regenerateButton: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    width: "100%",
  },
  regenerateButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});

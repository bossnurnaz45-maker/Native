import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  TextInput,
} from "react-native";



export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [inputText, setInputText] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleAddNote = () => {
    if (inputText.trim()) {
      if (editingIndex !== null) {
       
        const updatedNotes = [...notes];
        updatedNotes[editingIndex] = inputText.trim();
        setNotes(updatedNotes);
        setEditingIndex(null);
      } else {
     
        setNotes([...notes, inputText.trim()]);
      }
      setInputText("");
      setModalVisible(false);
    }
  };

  const handleEditNote = (index) => {
    setInputText(notes[index]);
    setEditingIndex(index);
    setModalVisible(true);
  };

  const handleDeleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setInputText("");
    setEditingIndex(null);
  };

  return (
    <View style={styles.container}>
        {notes.map((note, index) => (
          <View key={index} style={styles.noteItem}>
            <Text style={styles.noteText}>{note}</Text>
            <View style={styles.noteButtons}>
              <Pressable
                style={styles.editButton}
                onPress={() => handleEditNote(index)}
              >
                <Text style={styles.buttonText}>Редактирование</Text>
              </Pressable>
              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDeleteNote(index)}
              >
                <Text style={styles.buttonText}>Удалить</Text>
              </Pressable>
            </View>
          </View>
        ))}
    

      <Pressable
        style={({ pressed }) => [styles.pressBut, pressed && { opacity: 0.85 }]}
        hitSlop={8}
        onPress={() => {
          setInputText("");
          setEditingIndex(null);
          setModalVisible(true);
        }}
      >
        <Text style={styles.pressText}>Add Note</Text>
      </Pressable>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextInput
              style={styles.input}
              placeholder="Enter your note..."
              value={inputText}
              onChangeText={setInputText}
              multiline={true}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.closeButton]}
                onPress={handleCloseModal}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.addButton]}
                onPress={handleAddNote}
              >
                <Text style={styles.addButtonText}>Добавить</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    marginTop:50
  },
  notesContainer: {
    flex: 1,
    padding: 10,

  },
  noteItem: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  noteButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#FFA500',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FF4444',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  pressBut:{
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    minWidth: 120,
    position: 'absolute',
    bottom: 20,
    width: '90%',
  },
  pressText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:100
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButton: {
    backgroundColor: '#999',
  },
  addButton: {
    backgroundColor: '#007AFF',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
})
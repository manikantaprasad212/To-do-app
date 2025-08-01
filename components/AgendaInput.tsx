import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';

const AgendaInput = () => {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);

    const [newAgenda, setNewAgenda] = useState("");
    const addAgenda = useMutation(api.agendapro.addAgendapro);

    const handleAddAgenda = async () => {
        if(newAgenda.trim()) {
            try {
               await addAgenda({ text: newAgenda.trim()});
               setNewAgenda("");
            } catch (error) {
                console.log("Error adding a agenda", error);
                Alert.alert("Error", "Failed to add agenda")
                
            }
        }
    }
  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          placeholder="What needs to be done?"
          value={newAgenda}
          onChangeText={setNewAgenda}
          onSubmitEditing={handleAddAgenda}
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity onPress={handleAddAgenda} activeOpacity={0.8} disabled={!newAgenda.trim()}>
          <LinearGradient
            colors={newAgenda.trim() ? colors.gradients.primary : colors.gradients.muted}
            style={[homeStyles.addButton, !newAgenda.trim() && homeStyles.addButtonDisabled]}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default AgendaInput
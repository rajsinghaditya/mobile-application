// src/components/TagInput.tsx
// Tag input component for trip tags

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface TagInputProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  maxTags?: number;
}

export const TagInput: React.FC<TagInputProps> = ({
  tags,
  onTagsChange,
  maxTags = 8,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const [inputValue, setInputValue] = useState('');

  const addTag = (text: string) => {
    const trimmed = text.trim().toLowerCase();
    if (!trimmed || tags.includes(trimmed) || tags.length >= maxTags) {
      setInputValue('');
      return;
    }
    onTagsChange([...tags, trimmed]);
    setInputValue('');
  };

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <View>
      <Text
        style={[
          styles.label,
          {
            color: colors.textSecondary,
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            marginBottom: spacing[2],
          },
        ]}
      >
        Tags
      </Text>

      {/* Tag chips */}
      <View style={[styles.tagsContainer, { marginBottom: spacing[2] }]}>
        {tags.map((tag) => (
          <View
            key={tag}
            style={[
              styles.tag,
              {
                backgroundColor: colors.primary + '18',
                borderRadius: radius.full,
                paddingHorizontal: spacing[3],
                paddingVertical: spacing[1],
                marginRight: spacing[2],
                marginBottom: spacing[2],
                flexDirection: 'row',
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={{
                color: colors.primary,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
              }}
            >
              #{tag}
            </Text>
            <TouchableOpacity
              onPress={() => removeTag(tag)}
              hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
              style={{ marginLeft: spacing[1] }}
            >
              <Text style={{ color: colors.primary, fontSize: 12 }}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Input */}
      {tags.length < maxTags && (
        <View
          style={[
            styles.inputContainer,
            {
              borderColor: colors.border,
              borderRadius: radius.lg,
              backgroundColor: colors.surface,
              paddingHorizontal: spacing[3],
            },
          ]}
        >
          <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            onSubmitEditing={() => addTag(inputValue)}
            placeholder={`Add tag (${tags.length}/${maxTags})`}
            placeholderTextColor={colors.placeholder}
            returnKeyType="done"
            style={[
              styles.input,
              {
                color: colors.text,
                fontSize: typography.fontSize.sm,
                paddingVertical: spacing[2],
              },
            ]}
          />
        </View>
      )}

      <Text
        style={[
          styles.hint,
          { color: colors.textTertiary, fontSize: typography.fontSize.xs, marginTop: spacing[1] },
        ]}
      >
        Press Enter/Done to add a tag
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {},
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {},
  inputContainer: {
    borderWidth: 1.5,
  },
  input: {
    paddingHorizontal: 0,
  },
  hint: {},
});

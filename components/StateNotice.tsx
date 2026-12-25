import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { DiplomaticButton } from '@/components/DiplomaticButton';

type NoticeKind = 'empty' | 'loading' | 'error' | 'offline';

interface StateNoticeProps {
  kind: NoticeKind;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function StateNotice({
  kind,
  title,
  message,
  actionLabel,
  onAction,
}: StateNoticeProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  const borderColor =
    kind === 'error'
      ? theme.againstRed
      : kind === 'offline'
        ? theme.warningAmber
        : theme.border;

  const bgColor =
    kind === 'error'
      ? theme.againstRedBg
      : kind === 'offline'
        ? theme.warningAmberBg
        : theme.surfaceAlt;

  const tagColor =
    kind === 'error'
      ? theme.againstRed
      : kind === 'offline'
        ? theme.warningAmber
        : theme.textSecondary;

  return (
    <View style={[styles.box, { backgroundColor: bgColor, borderColor }]}>
      <Text style={[styles.tag, { color: tagColor }]}>
        {kind.toUpperCase()}
      </Text>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.message, { color: theme.textSecondary }]}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <View style={styles.actionWrap}>
          <DiplomaticButton
            label={actionLabel}
            onPress={onAction}
            variant="secondary"
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 8,
  },
  tag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  title: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  message: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  actionWrap: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
});

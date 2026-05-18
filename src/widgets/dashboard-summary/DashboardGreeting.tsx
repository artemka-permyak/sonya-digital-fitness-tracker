import { format } from 'date-fns';
import { Text, View } from 'react-native';

import { useDateLocale, useTranslation } from '@/shared/i18n';

type DashboardGreetingProps = {
  name: string;
};

export function DashboardGreeting({ name }: DashboardGreetingProps) {
  const { t } = useTranslation();
  const locale = useDateLocale();
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 5
      ? t('dashboard.greetingNight')
      : hour < 12
        ? t('dashboard.greetingMorning')
        : hour < 18
          ? t('dashboard.greetingAfternoon')
          : t('dashboard.greetingEvening');

  return (
    <View>
      <Text className="text-sm font-medium text-muted dark:text-muted-dark">
        {format(now, 'EEEE, MMM d', { locale })}
      </Text>
      <Text className="mt-0.5 text-3xl font-bold text-foreground dark:text-foreground-dark">
        {greeting} {name}
      </Text>
    </View>
  );
}

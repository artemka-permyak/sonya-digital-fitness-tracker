import { format } from 'date-fns';
import { Text, View } from 'react-native';

function greetingFor(hour: number): string {
  if (hour < 5) return 'Still up,';
  if (hour < 12) return 'Good morning,';
  if (hour < 18) return 'Good afternoon,';
  return 'Good evening,';
}

type DashboardGreetingProps = {
  name: string;
};

export function DashboardGreeting({ name }: DashboardGreetingProps) {
  const now = new Date();
  const greeting = greetingFor(now.getHours());

  return (
    <View>
      <Text className="text-sm font-medium text-muted dark:text-muted-dark">
        {format(now, 'EEEE, MMM d')}
      </Text>
      <Text className="mt-0.5 text-3xl font-bold text-foreground dark:text-foreground-dark">
        {greeting} {name}
      </Text>
    </View>
  );
}

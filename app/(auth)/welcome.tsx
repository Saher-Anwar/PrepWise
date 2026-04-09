import { WelcomeIllustration } from '@/components/auth/welcome-illustration';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link } from 'expo-router';
import {
  ClockIcon,
  ListChecksIcon,
  MoonStarIcon,
  ShoppingBasketIcon,
  SunIcon,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const FEATURES = [
  {
    icon: ListChecksIcon,
    label: 'Step-by-step precision',
  },
  {
    icon: ClockIcon,
    label: 'Your personal timing records',
  },
  {
    icon: ShoppingBasketIcon,
    label: 'Smart pantry tracking',
  },
] as const;

const SLIDE_DELAY_MS = 150;
const SLIDE_OFFSET = 60;

function FeatureItem({
  icon: FeatureIcon,
  label,
  index,
  isDark,
}: {
  icon: (typeof FEATURES)[number]['icon'];
  label: string;
  index: number;
  isDark: boolean;
}) {
  const translateX = useSharedValue(SLIDE_OFFSET);
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    const delay = index * SLIDE_DELAY_MS;
    translateX.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 120 }));
    opacity.value = withDelay(delay, withSpring(1, { damping: 20, stiffness: 100 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className="flex-row items-center gap-4 rounded-2xl bg-muted/60 px-4 py-3">
      <View className="size-9 items-center justify-center rounded-xl bg-primary/10">
        <FeatureIcon size={18} color={isDark ? '#f5f5f5' : '#1a1a1a'} strokeWidth={1.8} />
      </View>
      <Text className="text-sm font-medium text-foreground">{label}</Text>
    </Animated.View>
  );
}

export default function WelcomeScreen() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Theme toggle */}
      <View className="px-4 pt-2">
        <Button variant="ghost" size="icon" className="rounded-full" onPress={toggleColorScheme}>
          <Icon as={isDark ? SunIcon : MoonStarIcon} className="size-5 text-foreground" />
        </Button>
      </View>

      {/* Content: App name + tagline */}
      <View className="items-center gap-3 px-6 pt-4">
        <Text
          className="text-center text-5xl font-black tracking-tight text-foreground"
          style={{ letterSpacing: -1.5 }}>
          PrepWise
        </Text>
        <Text className="text-center text-base text-muted-foreground">
          Meal prep that actually works
        </Text>
      </View>

      {/* Hero illustration */}
      <View className="mt-6 w-full overflow-hidden rounded-[40px]" style={{ height: 340 }}>
        <WelcomeIllustration />
      </View>

      {/* Feature highlights + CTA */}
      <View className="flex-1 items-center justify-between px-6 pb-10 pt-6">
        {/* Feature highlights */}
        <View className="w-full gap-3">
          {FEATURES.map(({ icon, label }, index) => (
            <FeatureItem key={label} icon={icon} label={label} index={index} isDark={isDark} />
          ))}
        </View>

        {/* CTA buttons */}
        <Animated.View entering={FadeIn.delay(600).duration(400)} className="w-full gap-4">
          <Link href="/(auth)/sign-up" asChild>
            <Button size="lg" className="w-full rounded-2xl">
              <Text className="text-base font-semibold">Get Started</Text>
            </Button>
          </Link>

          <Link href="/(auth)/sign-in" asChild>
            <Button variant="ghost" className="w-full">
              <Text className="text-sm text-muted-foreground">
                I already have an account
              </Text>
            </Button>
          </Link>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

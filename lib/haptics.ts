import { WebHaptics } from 'web-haptics';

let hapticsInstance: WebHaptics | null = null;

const getHaptics = () => {
  if (typeof window === 'undefined') return null;
  if (!hapticsInstance) {
    try {
      hapticsInstance = new WebHaptics();
    } catch {
      return null;
    }
  }
  return hapticsInstance;
};

export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'error' = 'light') => {
  // Respect user preference for reduced motion
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const haptics = getHaptics();
  if (!haptics) return;

  try {
    switch (type) {
      case 'light':
        haptics.trigger(15);
        break;
      case 'medium':
        haptics.trigger(30);
        break;
      case 'heavy':
        haptics.trigger(50);
        break;
      case 'success':
        haptics.trigger('success');
        break;
      case 'error':
        haptics.trigger('error');
        break;
      default:
        haptics.trigger(15);
    }
  } catch {
    // Ignore if haptics fail
  }
};

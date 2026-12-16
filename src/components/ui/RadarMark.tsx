import Image from 'next/image';
import { APP_BRAND } from '@/lib/brand';

/** Brand icon mark used in the top bar and boot sequence. */
export function RadarMark({ size = 34 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-lg shadow-[0_0_12px_rgb(34_211_238/0.25)]"
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand-icon.png"
        alt={APP_BRAND.name}
        width={size}
        height={size}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );
}

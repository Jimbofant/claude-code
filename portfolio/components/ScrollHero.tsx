'use client';

import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';

// Placeholder white media/background until real onboard kart footage is
// ready to drop in (swap mediaType back to 'video' and point mediaSrc /
// bgImageSrc at the real files — see public/hero/).
const PLACEHOLDER_SRC = '/hero/white-placeholder.png';

export default function ScrollHero() {
  return (
    <ScrollExpandMedia
      mediaType="image"
      mediaSrc={PLACEHOLDER_SRC}
      bgImageSrc={PLACEHOLDER_SRC}
      title="Scroll The Lap"
      scrollToExpand="Scroll to expand ↓"
      textBlend
    >
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-hand text-2xl text-racing mb-2 rotate-[-2deg] inline-block">
          coming soon
        </p>
        <h2 className="font-display text-3xl sm:text-4xl mb-4 text-ink">
          Real onboard footage, once it&apos;s in the can.
        </h2>
        <p className="text-ink/70 leading-relaxed">
          This section will hold a proper kart-cam clip from my local track.
          Scroll behavior is wired up and ready — the white box above is
          standing in until the real video is dropped into{' '}
          <code className="font-mono text-sm">public/hero/</code>.
        </p>
      </div>
    </ScrollExpandMedia>
  );
}

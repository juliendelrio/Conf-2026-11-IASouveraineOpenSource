import { memo, useEffect, useRef } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import type { Slide } from '../deck';
import { VIDEO } from '../theme';

const PLAYER_STYLE: React.CSSProperties = { width: '100%', height: '100%' };

type SlidePlayerProps = { slide: Slide; target: number; animate: boolean };

// Plays the slide up to `target` and stops there; jumps straight to it when not animating (going back).
// When the slide declares a loop for that frame, it keeps playing the loop instead of stopping (until the next click).
// The Player itself stops at the target (`outFrame`), and each time it does, a loop starts over from its first frame.
// Playback follows the clock, so a busy or backgrounded window (screen sharing, the speaker view on top) skips
// frames: a check on each frame would overshoot the pause, show part of the next step, then reach the end of the slide
// and stop looping. `outFrame` is never overshot, and `ended` fires even when frames are skipped.
// Memoized so a theme switch (CSS variables on the parent) doesn't re-render the Player.
export const SlidePlayer = memo(({ slide, target, animate }: SlidePlayerProps) => {
  const ref = useRef<PlayerRef>(null);
  const loopFrom = slide.loops?.[target];

  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    let restart: ReturnType<typeof setTimeout> | undefined;
    const loop = () => {
      if (loopFrom === undefined) return;
      // After `ended` the Player is still marked as playing for a moment: start again on the next turn
      restart = setTimeout(() => {
        player.seekTo(loopFrom);
        player.play();
      }, 0);
    };
    player.addEventListener('ended', loop);
    if (!animate || player.getCurrentFrame() >= target) {
      player.pause();
      player.seekTo(target);
      loop();
    } else {
      player.play();
    }
    return () => {
      clearTimeout(restart);
      player.removeEventListener('ended', loop);
      player.pause();
    };
  }, [target, animate, loopFrom]);

  return (
    <Player
      ref={ref}
      component={slide.component}
      durationInFrames={slide.durationInFrames}
      compositionWidth={VIDEO.width}
      compositionHeight={VIDEO.height}
      fps={VIDEO.fps}
      initialFrame={animate ? 0 : target}
      // The slides have no sound. Unmuted, the Player waits for the browser's audio to start before moving a frame, and
      // the browser only starts it after a click in that window: the audience window, driven from the speaker view,
      // never gets one, so its animations froze, then caught up all at once
      initiallyMuted
      // Playback stops at the target by itself, even when frames are skipped
      outFrame={Math.max(target, 1)}
      // Stay on the target (the slide's resting state, or a pause) instead of jumping back to the empty first frame
      moveToBeginningWhenEnded={false}
      // Clicks and Space advance the presentation, they must not toggle playback
      clickToPlay={false}
      spaceKeyToPlayOrPause={false}
      style={PLAYER_STYLE}
    />
  );
});

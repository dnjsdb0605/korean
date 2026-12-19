import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Eye, RotateCcw, Volume2, CheckCircle2 } from 'lucide-react';
import { JAMO_STROKE_DATA, Point2D } from '../data/hangulData';
import { WordItem } from '../types/app';
import { playCorrectSound, playPopSound, speakKorean, stopSpeaking } from '../utils/audio';

interface Level1TracingProps {
  item: WordItem;
  isAudioMuted: boolean;
  onSuccess: () => void;
}

/** Subdivides a polyline into evenly spaced checkpoints in normalized [0..1] space */
function sampleStroke(points: Point2D[], sampleCount = 24): Point2D[] {
  if (points.length < 2) return points;
  const segLengths: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1][0] - points[i][0];
    const dy = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    totalLen += len;
  }
  if (totalLen === 0) return [points[0]];

  const sampled: Point2D[] = [];
  for (let s = 0; s <= sampleCount; s++) {
    const targetDist = (s / sampleCount) * totalLen;
    let acc = 0;
    for (let i = 0; i < segLengths.length; i++) {
      if (acc + segLengths[i] >= targetDist || i === segLengths.length - 1) {
        const localT = segLengths[i] > 0 ? (targetDist - acc) / segLengths[i] : 0;
        const clampedT = Math.max(0, Math.min(1, localT));
        const x = points[i][0] + (points[i + 1][0] - points[i][0]) * clampedT;
        const y = points[i][1] + (points[i + 1][1] - points[i][1]) * clampedT;
        sampled.push([x, y]);
        break;
      }
      acc += segLengths[i];
    }
  }
  return sampled;
}

export function Level1Tracing({ item, isAudioMuted, onSuccess }: Level1TracingProps) {
  const strokeInfo = JAMO_STROKE_DATA[item.word] ?? JAMO_STROKE_DATA['ㄱ'];
  const isVowel = strokeInfo.category === '모음';
  const strokeColor = isVowel ? '#EA580C' : '#2563EB';
  const strokeSoftBg = isVowel ? 'rgba(234, 88, 12, 0.14)' : 'rgba(37, 99, 235, 0.14)';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [completedStrokes, setCompletedStrokes] = useState<number>(0);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [visualPulse, setVisualPulse] = useState<boolean>(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('번호를 따라 선을 그어 보세요');
  const [demoProgress, setDemoProgress] = useState<number | null>(null);
  const [canvasSize, setCanvasSize] = useState<number>(280);

  // Active pointer stroke tracking refs (avoids excessive React re-renders during 60fps drawing)
  const isDrawingRef = useRef<boolean>(false);
  const activePointsRef = useRef<Point2D[]>([]);
  const maxCheckpointRef = useRef<number>(0);
  const hitCountRef = useRef<number>(0);
  const demoRafRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const sampledStrokes = useMemo(
    () => strokeInfo.strokes.map((stroke) => sampleStroke(stroke, 22)),
    [strokeInfo]
  );

  const triggerSpeak = useCallback(
    (text?: string) => {
      const phrase = text ?? strokeInfo.spokenText;
      speakKorean(phrase, {
        muted: isAudioMuted,
        rate: 0.85,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onVisualFallback: () => {
          setVisualPulse(true);
          window.setTimeout(() => setVisualPulse(false), 750);
        },
      });
    },
    [isAudioMuted, strokeInfo.spokenText]
  );

  // Reset state whenever the question changes
  useEffect(() => {
    setCompletedStrokes(0);
    setIsDone(false);
    setDemoProgress(null);
    setFeedbackMsg('1번 점부터 화살표 방향으로 따라 써 보세요');
    activePointsRef.current = [];
    isDrawingRef.current = false;
    maxCheckpointRef.current = 0;
    hitCountRef.current = 0;

    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const speakDelay = window.setTimeout(() => {
      triggerSpeak(strokeInfo.spokenText);
    }, 240);

    return () => {
      window.clearTimeout(speakDelay);
      stopSpeaking();
      if (demoRafRef.current) {
        cancelAnimationFrame(demoRafRef.current);
      }
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [item.id, strokeInfo.spokenText, triggerSpeak]);

  // Measure responsive square canvas container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const side = Math.max(200, Math.min(Math.floor(rect.width), Math.floor(rect.height), 340));
      setCanvasSize(side);
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Draw helper
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvasSize;
    if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    // 1. Notebook cross-hair dashed guides (십자 점선 안내선)
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(size / 2, 12);
    ctx.lineTo(size / 2, size - 12);
    ctx.moveTo(12, size / 2);
    ctx.lineTo(size - 12, size / 2);
    ctx.stroke();
    ctx.restore();

    const drawPath = (pts: Point2D[]) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * size, pts[0][1] * size);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0] * size, pts[i][1] * size);
      }
      ctx.stroke();
    };

    const strokeThickness = Math.max(18, Math.round(size * 0.088));

    // 2. Full letter background template (soft light gray)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = strokeThickness;
    strokeInfo.strokes.forEach((stroke) => drawPath(stroke));
    ctx.restore();

    // 3. Completed strokes (crisp painted color)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeThickness;
    for (let i = 0; i < completedStrokes; i++) {
      drawPath(strokeInfo.strokes[i]);
    }
    ctx.restore();

    // 4. Active stroke guide highlight + direction arrow + start badge
    if (!isDone && completedStrokes < strokeInfo.strokes.length) {
      const currentStroke = strokeInfo.strokes[completedStrokes];
      const currentSampled = sampledStrokes[completedStrokes];

      // Soft highlight track
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = strokeSoftBg;
      ctx.lineWidth = strokeThickness + 10;
      drawPath(currentStroke);
      ctx.restore();

      // Inner dashed guide line
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]);
      drawPath(currentStroke);
      ctx.restore();

      // Direction arrow near end of current stroke
      if (currentSampled.length >= 2) {
        const endPt = currentSampled[currentSampled.length - 1];
        const prevPt = currentSampled[Math.max(0, currentSampled.length - 4)];
        const angle = Math.atan2(endPt[1] - prevPt[1], endPt[0] - prevPt[0]);
        const ex = endPt[0] * size;
        const ey = endPt[1] * size;
        const arrowLen = Math.max(10, size * 0.042);

        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(angle);
        ctx.fillStyle = strokeColor;
        ctx.beginPath();
        ctx.moveTo(4, 0);
        ctx.lineTo(-arrowLen, -arrowLen * 0.65);
        ctx.lineTo(-arrowLen, arrowLen * 0.65);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Start number badge (1, 2, 3...)
      const startPt = currentStroke[0];
      const sx = startPt[0] * size;
      const sy = startPt[1] * size;
      const badgeR = Math.max(13, Math.round(size * 0.052));

      ctx.save();
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.arc(sx, sy, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${Math.max(13, Math.round(badgeR * 1.15))}px "Noto Sans KR", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(completedStrokes + 1), sx, sy + 1);
      ctx.restore();

      // Animated demo dot if "순서 보기" is playing
      if (demoProgress !== null && currentSampled.length > 0) {
        const idx = Math.max(
          0,
          Math.min(
            currentSampled.length - 1,
            Math.floor(demoProgress * (currentSampled.length - 1))
          )
        );
        const dp = currentSampled[idx];
        ctx.save();
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(dp[0] * size, dp[1] * size, badgeR * 0.82, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. User's live active ink stroke
    if (activePointsRef.current.length > 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = strokeColor;
      ctx.globalAlpha = 0.88;
      ctx.lineWidth = strokeThickness * 0.92;
      drawPath(activePointsRef.current);
      ctx.restore();
    }

    ctx.restore();
  }, [canvasSize, completedStrokes, demoProgress, isDone, sampledStrokes, strokeColor, strokeInfo.strokes, strokeSoftBg]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point2D | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return [(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height];
  };

  const evaluatePointAgainstStroke = (pt: Point2D) => {
    const checkpoints = sampledStrokes[completedStrokes];
    if (!checkpoints || checkpoints.length === 0) return;

    const tolerance = 0.165; // Forgiving touch radius for young elementary learners
    let matchedIndex = -1;
    let bestDist = Infinity;

    // Look ahead from current progress so strokes follow directional order
    const searchStart = Math.max(0, maxCheckpointRef.current - 2);
    const searchEnd = Math.min(checkpoints.length - 1, maxCheckpointRef.current + 6);

    for (let i = searchStart; i <= searchEnd; i++) {
      const dist = Math.hypot(pt[0] - checkpoints[i][0], pt[1] - checkpoints[i][1]);
      if (dist <= tolerance && dist < bestDist) {
        bestDist = dist;
        matchedIndex = i;
      }
    }

    if (matchedIndex !== -1) {
      if (matchedIndex > maxCheckpointRef.current) {
        maxCheckpointRef.current = matchedIndex;
      }
      hitCountRef.current += 1;
    }
  };

  const completeCurrentStroke = () => {
    isDrawingRef.current = false;
    activePointsRef.current = [];
    maxCheckpointRef.current = 0;
    hitCountRef.current = 0;

    const nextCount = completedStrokes + 1;
    setCompletedStrokes(nextCount);

    if (nextCount >= strokeInfo.strokes.length) {
      setIsDone(true);
      setFeedbackMsg(`멋져요! '${strokeInfo.jamo}' 완성!`);
      playCorrectSound(isAudioMuted);
      window.setTimeout(() => {
        triggerSpeak(`${strokeInfo.name}! ${strokeInfo.sampleWord}!`);
      }, 260);
      advanceTimerRef.current = window.setTimeout(() => {
        onSuccess();
      }, 1150);
    } else {
      playPopSound(isAudioMuted);
      setFeedbackMsg(`잘했어요! 이번엔 ${nextCount + 1}번 선을 그어 보세요`);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDone) return;
    const pt = getNormalizedPoint(e);
    if (!pt) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setDemoProgress(null);

    const startPt = strokeInfo.strokes[completedStrokes][0];
    const distToStart = Math.hypot(pt[0] - startPt[0], pt[1] - startPt[1]);

    // Check if child starts near the numbered start circle
    if (distToStart > 0.24) {
      setFeedbackMsg(`${completedStrokes + 1}번 동그라미에서 시작해 보세요!`);
      return;
    }

    isDrawingRef.current = true;
    activePointsRef.current = [pt];
    maxCheckpointRef.current = 0;
    hitCountRef.current = 1;
    evaluatePointAgainstStroke(pt);
    renderCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isDone) return;
    const pt = getNormalizedPoint(e);
    if (!pt) return;

    const prev = activePointsRef.current[activePointsRef.current.length - 1];
    if (prev && Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) < 0.008) return;

    activePointsRef.current.push(pt);
    evaluatePointAgainstStroke(pt);
    renderCanvas();

    // Auto-snap complete as soon as the child reaches the end of the guide!
    const checkpoints = sampledStrokes[completedStrokes];
    if (checkpoints && maxCheckpointRef.current >= checkpoints.length - 2 && hitCountRef.current >= 4) {
      completeCurrentStroke();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || isDone) return;
    isDrawingRef.current = false;

    const checkpoints = sampledStrokes[completedStrokes];
    const ratio = checkpoints ? maxCheckpointRef.current / Math.max(1, checkpoints.length - 1) : 0;

    if (ratio >= 0.72 && hitCountRef.current >= 4) {
      completeCurrentStroke();
    } else {
      activePointsRef.current = [];
      maxCheckpointRef.current = 0;
      hitCountRef.current = 0;
      setFeedbackMsg('끝까지 천천히 이어서 그려 보세요!');
      renderCanvas();
    }
  };

  const handleReset = () => {
    if (isDone) return;
    activePointsRef.current = [];
    maxCheckpointRef.current = 0;
    hitCountRef.current = 0;
    setCompletedStrokes(0);
    setFeedbackMsg('처음부터 다시 천천히 써 보세요');
    playPopSound(isAudioMuted);
  };

  const handlePlayDemo = () => {
    if (isDone) return;
    if (demoRafRef.current) cancelAnimationFrame(demoRafRef.current);
    const startTime = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const t = Math.max(0, (now - startTime) / duration);
      if (t >= 1) {
        setDemoProgress(null);
        return;
      }
      setDemoProgress(t);
      demoRafRef.current = requestAnimationFrame(tick);
    };

    demoRafRef.current = requestAnimationFrame(tick);
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col items-center justify-between gap-3 md:flex-row md:items-center md:justify-center md:gap-8">
      {/* Left / Top Info Card */}
      <div className="flex w-full max-w-md shrink-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 card-tactile md:w-72 md:flex-col md:items-center md:p-6 md:text-center">
        <div className="flex items-center gap-3 md:flex-col md:gap-2">
          <motion.div
            animate={
              visualPulse || isSpeaking
                ? { scale: [1, 1.14, 1], rotate: [0, -4, 4, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.45 }}
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-4xl md:h-24 md:w-24 md:text-6xl ${
              isVowel ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
            }`}
          >
            {strokeInfo.jamo}
          </motion.div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 md:justify-center">
              <span>{strokeInfo.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {Math.min(completedStrokes + 1, strokeInfo.strokes.length)}/{strokeInfo.strokes.length}획
              </span>
            </div>
            <h2 className="font-display text-2xl leading-tight text-slate-900 md:mt-1 md:text-3xl">
              {strokeInfo.name}
            </h2>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-slate-600 md:justify-center">
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.hintText}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerSpeak(strokeInfo.spokenText)}
          className={`flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-transform whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:mt-3 md:w-full ${
            isVowel ? 'bg-orange-500 hover:bg-orange-600 btn-tactile-orange' : 'bg-blue-600 hover:bg-blue-700 btn-tactile-blue'
          }`}
          aria-label="글자 소리 다시 듣기"
        >
          <Volume2 className={`h-5 w-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
          <span className="hidden sm:inline md:inline">소리 듣기</span>
        </button>
      </div>

      {/* Center / Right Tracing Notebook Canvas */}
      <div className="flex min-h-0 w-full max-w-md flex-1 flex-col items-center justify-center gap-2.5 md:max-w-lg">
        <div
          ref={containerRef}
          className="relative flex min-h-0 w-full flex-1 items-center justify-center"
        >
          <div
            style={{ width: canvasSize, height: canvasSize }}
            className={`relative overflow-hidden rounded-3xl border-2 notebook-grid transition-colors ${
              isDone ? 'border-emerald-400 bg-emerald-50/30' : 'border-slate-300'
            }`}
          >
            <canvas
              ref={canvasRef}
              style={{ width: canvasSize, height: canvasSize, touchAction: 'none' }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="block cursor-crosshair select-none"
              aria-label={`${strokeInfo.jamo} 따라 쓰기 연습판`}
            />

            {isDone && (
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="pointer-events-none absolute right-3 top-3 flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>완성</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom feedback & utility controls */}
        <div className="flex w-full max-w-[340px] shrink-0 flex-col items-center gap-2">
          <p className="text-center text-sm font-medium text-slate-700" aria-live="polite">
            {feedbackMsg}
          </p>
          <div className="flex w-full items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handlePlayDemo}
              disabled={isDone}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Eye className="h-4 w-4 text-amber-500" />
              <span>순서 보기</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={isDone}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <RotateCcw className="h-4 w-4 text-slate-500" />
              <span>지우기</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

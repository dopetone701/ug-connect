"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useGlobalCast } from "@/stores/use-global-cast";

import BackBtn from "../back-btn";
import UGConnectPuzzleSync from "@/modal-generator/puzzle-vector-syncing-icon";
import PlayBtnIcon from "./../../../../../modal-generator/svg-icons/play-btn-icon";
import Reverse10Icon from "./../../../../../modal-generator/svg-icons/minus-10-revolve-icon";
import Replay10Icon from "./../../../../../modal-generator/svg-icons/plus-10-revolve-icon";
import ViewMoreIcon from "./../../../../../modal-generator/svg-icons/view-more-icon";
import QualitySettings from "./quality-settings";
import NextMovie from "./next-movie";
import VideoCastBtn from "./vide-cast";
import FullscreenListDrawer from "./fullscreen-list-drawer";
import { useFullscreenListDrawer } from "@/stores/use-fullscreen-list-drawer";

export default function PlayerOverlay({
  movie,
  showControls,
  isLoading,
  playing,
  progress,
  bufferedProgress,
  currentTime,
  duration,
  isFullScreen,
  isMobile = false,
  formatTime,
  onSeek,
  onTogglePlay,
  onToggleFullscreen,
  onSkip,
  onBack,
  onShowControls,
  onInteractionStart,
  onInteractionEnd,
  onQualityChange,
  onClose,
  onExpand,
  isMini = false,
  currentEpisodeIndex = 0,
  episodes = [],
  isSeries = false,
  autoPlayOn = false,
  onNextEpisode,
    onPrevEpisode,
    setAutoPlayOn,
    onSelectEpisode,
  }: any) {

  const { pcPanelOpen } = useGlobalCast();
  const { toggle: toggleListDrawer, close: closeListDrawer } = useFullscreenListDrawer();
  const keepControlsVisible = () => onShowControls?.();

  const startInteraction = () => {
    onInteractionStart?.();
    keepControlsVisible();
  };

  const endInteraction = () => onInteractionEnd?.();

  const [miniActionsVisible, setMiniActionsVisible] = useState(true);

  const miniActionsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearMiniActionsTimer = useCallback(() => {
    if (miniActionsTimerRef.current !== null) {
      clearTimeout(miniActionsTimerRef.current);
      miniActionsTimerRef.current = null;
    }
  }, []);

  const showMiniActions = useCallback(() => {
    setMiniActionsVisible(true);
    clearMiniActionsTimer();

    miniActionsTimerRef.current = setTimeout(() => {
      setMiniActionsVisible(false);
      miniActionsTimerRef.current = null;
    }, 3000);
  }, [clearMiniActionsTimer]);

  const [showCastPanel, setShowCastPanel] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    const check = () => setIsLandscape(window.innerWidth > window.innerHeight);
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  const isDesktopCast = !isMobile || isLandscape || (typeof window !== "undefined" && window.innerWidth >= 1024);

  const showArrowList = isFullScreen && isLandscape;

  // Close list drawer when leaving fullscreen / landscape
  useEffect(() => {
    if (!isFullScreen || !isLandscape) closeListDrawer();
  }, [isFullScreen, isLandscape, closeListDrawer]);

  useEffect(() => {
    if (!isMini) {
      clearMiniActionsTimer();
      setMiniActionsVisible(true);
      return;
    }

    showMiniActions();

    return () => {
      clearMiniActionsTimer();
    };
  }, [isMini, showMiniActions, clearMiniActionsTimer]);

  if (isMini) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 9999,
          pointerEvents: "auto",
          overflow: "visible",
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
        }}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          e.stopPropagation();
          if (!miniActionsVisible) {
            showMiniActions();
          } else {
            onExpand?.();
          }
        }}
      >
        <button
          type="button"
          data-no-drag
          aria-label="Expand"
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.3)",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            zIndex: 10002,
            pointerEvents: "auto",
            opacity: miniActionsVisible ? 1 : 0,
            transition: "opacity 250ms ease",
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onExpand?.();
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
        </button>

        <button
          type="button"
          data-no-drag
          aria-label="Close"
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.3)",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            zIndex: 10003,
            pointerEvents: "auto",
            opacity: miniActionsVisible ? 1 : 0,
            transition: "opacity 250ms ease",
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onClose ? onClose() : onBack?.();
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><path d="M1 1L11 11M11 1L1 11" /></svg>
        </button>

        <button
          type="button"
          data-no-drag
          aria-label="Play"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.58)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            zIndex: 10001,
            pointerEvents: miniActionsVisible ? "auto" : "none",
            opacity: miniActionsVisible ? 1 : 0,
            visibility: miniActionsVisible ? "visible" : "hidden",
            transition: "opacity 250ms ease, visibility 250ms ease",
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            showMiniActions();
            onTogglePlay?.();
          }}
        >
          <PlayBtnIcon playing={playing} size={30} />
        </button>
      </div>
    );
  }

  const skipButtonStyle = {
    position: "absolute" as const,
    top: "50%",
    width: "40px",
    height: "40px",
    padding: 0,
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    zIndex: 9999,
    transform: "translate(-50%, -50%)",
    pointerEvents: "auto" as const,
  } as const;

  return (
    <>
      {!isFullScreen && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            zIndex: 10000,
            pointerEvents: showControls ? "auto" : "none",
            opacity: showControls ? 1 : 0,
            visibility: showControls ? "visible" : "hidden",
            transition: "opacity 250ms ease, visibility 250ms ease",
          }}
        >
          {isMobile ? (
            <button
              type="button"
              onPointerUp={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBack?.();
              }}
              className="w-10 h-10 rounded-full bg-black/60 backdrop-blur flex items-center justify-center text-white border border-white/10"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          ) : (
            <BackBtn
              onClick={() => onBack?.()}
              className="w-8 h-8 mr-1"
            />
          )}
        </div>
      )}

      <div
        className={`center-top ${showControls ? "show" : ""}`}
        style={{ pointerEvents: showControls ? "auto" : "none" }}
      >
        <div
          className="top-left"
          style={{
            marginLeft: !isFullScreen ? (isMobile ? "52px" : isLandscape || isDesktopCast ? "56px" : "48px") : "0",
            transition: "margin-left 0.2s ease",
          }}
        >
          <div className="top-pills">
            <span className="c-pill">{movie?.vj}</span>
          </div>
        </div>

        <div className="fullscreen-logo top-right">
          <img src="/logo.png" alt="logo" />
        </div>
      </div>

   

{/* UG CONNECT PUZZLE VIDEO SYNC */}
{isLoading && (
  <div
    className="connect-loader"
    role="status"
    aria-label="Video loading"
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 10000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "10px",
      pointerEvents: "none",
    }}
  >
    <UGConnectPuzzleSync
      size={isMobile ? 58 : 76}
      speed={1}
      animated
      glow
      ariaLabel="UG Connect syncing video"
    />

    {isLoading === "reconnecting" && (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          animation: "ugConnectionFlash 1.5s ease-in-out infinite",
        }}
      >
        <span
          style={{
            color: "#F5F5F5",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          Low connection
        </span>

        <span
          style={{
            color: "#A8B5AC",
            fontSize: "11px",
            fontWeight: 400,
          }}
        >
          Reconnecting..
        </span>
      </div>
    )}

    <style>{`
      @keyframes ugConnectionFlash {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
    `}</style>
  </div>
)}



      {showControls && !isLoading && !pcPanelOpen && (
        <div
          className="center-controls-layer"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 9999,
            pointerEvents: "none",
          }}
        >
          <button
            type="button"
            style={{
              ...skipButtonStyle,
              left: "calc(50% - 100px)",
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSkip?.(-10);
            }}
          >
            <Reverse10Icon />
          </button>

          <button
            type="button"
            className="play-apple"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay?.();
            }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 9999,
              width: "72px",
              height: "72px",
              border: "none",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              pointerEvents: "auto",
            }}
          >
            <span className="play-apple-core">
              <PlayBtnIcon playing={playing} size={64} />
            </span>
          </button>

          <button
            type="button"
            style={{
              ...skipButtonStyle,
              left: "calc(50% + 100px)",
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSkip?.(10);
            }}
          >
            <Replay10Icon />
          </button>
        </div>
      )}

      <div
        className={`connect-controls ${showControls ? "show" : ""}`}
        style={{ pointerEvents: showControls ? "auto" : "none", display: "flex", flexDirection: "column" }}
        onPointerMove={keepControlsVisible}
      >
        <div className="cc-progress-bottom" style={{ order: 1, marginBottom: "8px" }}>
          <div
            className="starz-progress"
            style={{ touchAction: "none", cursor: "pointer" }}
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              startInteraction();

              const bar = e.currentTarget;
              bar.setPointerCapture(e.pointerId);

              const seekFromPointer = (clientX: number) => {
                const bg = bar.querySelector(
                  ".starz-progress-bg"
                ) as HTMLElement | null;

                if (!bg) return;

                onSeek?.(clientX, bg.getBoundingClientRect());
              };

              seekFromPointer(e.clientX);

              const handleMove = (ev: PointerEvent) => {
                seekFromPointer(ev.clientX);
              };

              const handleUp = () => {
                bar.removeEventListener("pointermove", handleMove);
                bar.removeEventListener("pointerup", handleUp);
                bar.removeEventListener("pointercancel", handleUp);
                endInteraction();
              };

              bar.addEventListener("pointermove", handleMove);
              bar.addEventListener("pointerup", handleUp);
              bar.addEventListener("pointercancel", handleUp);
            }}
          >
            <div className="starz-progress-bg">
              <div
                className="starz-buffered"
                style={{ width: `${bufferedProgress}%` }}
              />
              <div
                className="starz-progress-fill"
                style={{ width: `${progress}%` }}
              />
              <div
                className="starz-thumb"
                style={{ left: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="cc-above-progress" style={{ order: 2 }}>
          <span className="cc-left-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <div
            className="cc-right-simple"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <NextMovie
                currentIndex={currentEpisodeIndex}
                total={episodes?.length || 0}
                isSeries={isSeries}
                autoPlayOn={autoPlayOn}
                onNext={onNextEpisode}
                onPrev={onPrevEpisode}
                onToggleAutoPlay={setAutoPlayOn}
              />
            </div>

            {showArrowList && (
              <button
                type="button"
                aria-label="Show list"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleListDrawer();
                }}
                onPointerDown={(e) => e.stopPropagation()}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  width: 36,
                  height: 36,
                  minWidth: 36,
                  flexShrink: 0,
                  overflow: "visible",
                }}
              >
                <ViewMoreIcon size={32} color="#ffffff" strokeWidth={16} />
              </button>
            )}

            <VideoCastBtn />

            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {/* @ts-ignore */}
              <QualitySettings onQualityChange={onQualityChange} />
            </div>

            <button
              type="button"
              className="cc-icon apple-full"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFullscreen?.();
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                <path
                  d={
                    isFullScreen
                      ? "M9 4v5H4M4 4l6 6M15 4v5h5M20 4l-6 6M9 20v-5H4M4 20l6-6M15 20v-5h5M20 20l-6-6"
                      : "M4 9V4h5M4 4l6 6M20 9V4h-5M20 4l-6 6M4 15v5h5M4 20l6-6M20 15v5h-5M20 20l-6-6"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen list drawer — sibling, not inside connect-controls */}
<FullscreenListDrawer
        current={movie}
        onSelectEpisode={onSelectEpisode}
        currentEpisodeId={episodes?.[currentEpisodeIndex]?.id ?? null}
      />
    </>
  );
}


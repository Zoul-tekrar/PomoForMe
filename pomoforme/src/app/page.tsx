"use client";
import { useState, useRef, useEffect } from "react";
import {
  pomoSettingsHardCoded,
  pomoTimersHardCoded,
} from "./data/pomoSettings";
import { toTimeFromSeconds } from "./helpers/timerHelper";

export default function Home() {
  type Mode = "focus" | "shortBreak" | "longBreak";

  const [isPomoRunning, setIsPomoRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(
    pomoTimersHardCoded.focusTime,
  );
  const [mode, setMode] = useState<Mode>("focus");
  const [completedPoms, setCompletedPoms] = useState(0);

  const time = toTimeFromSeconds(totalSeconds);

  const mins = String(time.absMins).padStart(2, "0");
  const seconds = String(time.secondsRemainder).padStart(2, "0");

  const currentInterval = useRef<number | null>(null);

  useEffect(() => {
    if (isPomoRunning && totalSeconds <= 0) {
      handleStopTimer();

      if (mode === "focus") {
        setCompletedPoms((pv) => pv + 1);
      }

      handleNextMode();
    }
  }, [totalSeconds, isPomoRunning]);

  useEffect(() => {
    if (
      !isPomoRunning &&
      totalSeconds > 0 &&
      ((mode === "focus" &&
        pomoSettingsHardCoded.startPomoAuto &&
        completedPoms != 0) ||
        ((mode === "shortBreak" || mode === "longBreak") &&
          pomoSettingsHardCoded.startBreaksAuto))
    ) {
      handleStartTimer();
    }
  }, [mode]);

  useEffect(() => {
    return () => {
      if (currentInterval.current) {
        window.clearInterval(currentInterval.current);
      }
    };
  }, []);

  return (
    <div
      className={`container text-center timer-holder ${getBgClassForMode(
        mode,
      )}`}
    >
      <div className="row">
        <PomoButtons />
      </div>

      <div className="row mt-5">
        <div className="col">
          <h1 className="display-1 text-light">
            {mins} : {seconds}
          </h1>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col d-flex justify-content-center gap-3">
          <ActionButton />
          <button
            onClick={handleResetTimer}
            className="btn btn-light px-4 py-2"
          >
            Reset
          </button>
        </div>
      </div>
      <h3 className="display-2 text-light">#{completedPoms}</h3>
    </div>
  );

  function handleStartTimer(): void {
    if (!isPomoRunning) {
      if (currentInterval.current) {
        handleStopTimer();
      }
      setIsPomoRunning(true);
      currentInterval.current = window.setInterval(startTimer, 1000);
    }
  }

  function handleStopTimer(): void {
    setIsPomoRunning(false);
    if (currentInterval.current) window.clearInterval(currentInterval.current);
    currentInterval.current = null;
  }

  function handleResetTimer(): void {
    handleStopTimer();
    setTotalSeconds(getTotalSeconds(mode));
  }

  function handleNextMode() {
    setMode((prevMode) => {
      let nextMode: Mode;

      if (prevMode === "focus") {
        nextMode = "shortBreak";
      } else if (prevMode === "shortBreak") {
        nextMode = "longBreak";
      } else if (prevMode === "longBreak") {
        nextMode = "focus";
      } else {
        throw new Error("Unknown mode");
      }

      setTotalSeconds(getTotalSeconds(nextMode));
      return nextMode;
    });
  }

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setTotalSeconds(getTotalSeconds(nextMode));
    handleStopTimer();
  }

  function PomoButtons() {
    let pomodoroClassName = "btn bg-light";
    let shortBreakClassName = "btn bg-light";
    let longBreakClassName = "btn bg-light";

    if (mode === "focus") {
      pomodoroClassName = "btn bg-warning";
    } else if (mode === "shortBreak") {
      shortBreakClassName = "btn bg-warning";
    } else if (mode === "longBreak") {
      longBreakClassName = "btn bg-warning";
    }
    return (
      <div className="col d-flex justify-content-center gap-3 mt-5">
        <button
          onClick={() => {
            changeMode("focus");
          }}
          className={pomodoroClassName}
        >
          Pomodoro
        </button>
        <button
          onClick={() => {
            changeMode("shortBreak");
          }}
          className={shortBreakClassName}
        >
          Short Break
        </button>
        <button
          onClick={() => {
            changeMode("longBreak");
          }}
          className={longBreakClassName}
        >
          Long Break
        </button>
      </div>
    );
  }

  function ActionButton() {
    if (!isPomoRunning) {
      return (
        <button onClick={handleStartTimer} className="btn btn-light px-4 py-2">
          Start
        </button>
      );
    } else {
      return (
        <button onClick={handleStopTimer} className="btn btn-light px-4 py-2">
          Pause
        </button>
      );
    }
  }

  function getTotalSeconds(mode: Mode) {
    switch (mode) {
      case "focus":
        return pomoTimersHardCoded.focusTime;
      case "shortBreak":
        return pomoTimersHardCoded.shortBreak;
      case "longBreak":
        return pomoTimersHardCoded.longBreak;
    }
  }

  function startTimer() {
    setTotalSeconds((pv) => {
      if (pv < 0) {
        return 0;
      }
      return pv - 1;
    });
  }

  function getBgClassForMode(mode: Mode) {
    switch (mode) {
      case "focus":
        return "focus-bg";
      case "shortBreak":
        return "shortbreak-bg";
      case "longBreak":
        return "longbreak-bg";
      default:
        return "";
    }
  }
}

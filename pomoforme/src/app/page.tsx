"use client";
import { useState, useRef, useEffect } from "react";
import { pomoSettingsHardCoded } from "../../data/pomoSettings";
import { toTimeFromSeconds } from "./helpers/timerHelper";
import { WorkingOn } from "@/components/workingOn";
import { getTaskCategories, TaskCategory } from "@/api/taskCategories";
import { TaskPage } from "@/components/taskPage";

export default function Home() {
  type Mode = "focus" | "shortBreak" | "longBreak";

  const [isPomoRunning, setIsPomoRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(
    pomoSettingsHardCoded.timers.focusTime,
  );

  const [categories, setCategories] = useState<TaskCategory[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [mode, setMode] = useState<Mode>("focus");
  const [completedPoms, setCompletedPoms] = useState(0);

  const time = toTimeFromSeconds(totalSeconds);

  const mins = String(time.absMins).padStart(2, "0");
  const seconds = String(time.secondsRemainder).padStart(2, "0");

  const currentInterval = useRef<number | null>(null);
  const skipAutoStartRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await getTaskCategories();
        if (cancelled) return;
        setCategories(list);
        if (list.length > 0) {
          setSelectedId(list[0].id);
        }
      } catch (e) {
        console.error(e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isPomoRunning && totalSeconds <= 0) {
      console.log("Timer finished");
      stopTimer();

      if (mode === "focus") {
        setCompletedPoms((pv) => {
          return pv + 1;
        });
      }

      handleNextMode();
    }
    if (skipAutoStartRef.current) {
      skipAutoStartRef.current = false;
      return;
    }

    if (
      !isPomoRunning &&
      totalSeconds > 0 &&
      ((mode === "focus" &&
        pomoSettingsHardCoded.settings.startPomoAuto &&
        completedPoms != 0) ||
        ((mode === "shortBreak" || mode === "longBreak") &&
          pomoSettingsHardCoded.settings.startBreaksAuto))
    ) {
      handleStartTimer();
    }
  }, [totalSeconds, isPomoRunning, mode]);

  useEffect(() => {
    return () => {
      if (currentInterval.current) {
        window.clearInterval(currentInterval.current);
      }
    };
  }, []);

  async function handleCreateCategory(name: string) {
    const created = await createTaskCategory(name);
    setCategories((prev) => prev);
    setSelectedId(selectedId);
    return created;
  }

  return (
    <div className={`container timer-holder ${getBgClassForMode(mode)}`}>
      <div className="row">
        <PomoButtons />
      </div>

      <WorkingOn
        categories={categories}
        onSelect={(id) => {
          setSelectedId(id);
        }}
        selectedId={selectedId}
      ></WorkingOn>

      <div className="row mt-5 text-center">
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
      <div className="row align-items-center justify-content-between mt-5">
        <div className="col minus-btn text-center">
          {completedPoms > 0 && (
            <button
              onClick={handleRemoveCompletedPoms}
              type="button"
              className="btn btn-light"
            >
              -
            </button>
          )}
        </div>
        <div className="col-auto">
          <h3 className="display-2 text-light">#{completedPoms}</h3>
        </div>
        <div className="col plus-btn text-center">
          <button
            onClick={handleAddCompletedPoms}
            type="button"
            className="btn btn-light"
          >
            +
          </button>
        </div>
      </div>
      <TaskPage></TaskPage>
    </div>
  );

  function handleStartTimer(): void {
    if (!isPomoRunning) {
      if (currentInterval.current) {
        stopTimer();
      }
      setIsPomoRunning(true);
      currentInterval.current = window.setInterval(startTimer, 1000);
    }
  }

  function handleStopTimer() {
    skipAutoStartRef.current = true;
    stopTimer();
  }

  function stopTimer(): void {
    setIsPomoRunning(false);
    if (currentInterval.current) window.clearInterval(currentInterval.current);
    currentInterval.current = null;
  }

  function handleResetTimer(): void {
    skipAutoStartRef.current = true;
    stopTimer();
    setTotalSeconds(getTotalSeconds(mode));
  }

  function handleAddCompletedPoms() {
    setCompletedPoms((p) => p + 1);
  }

  function handleRemoveCompletedPoms() {
    if (completedPoms > 0) setCompletedPoms((p) => p - 1);
  }

  function handleNextMode() {
    setMode((prevMode) => {
      let nextMode: Mode;
      const longBreakIntervals = pomoSettingsHardCoded.settings.longBreaksEvery;
      const completedPomsNow = completedPoms + 1;
      const modForIntervals = completedPomsNow % longBreakIntervals;

      if (prevMode === "focus") {
        nextMode =
          completedPomsNow !== 0 && modForIntervals === 0
            ? "longBreak"
            : "shortBreak";
      } else if (prevMode === "longBreak" || prevMode === "shortBreak") {
        nextMode = "focus";
      } else {
        throw new Error("Unknown mode");
      }

      setTotalSeconds(getTotalSeconds(nextMode));
      return nextMode;
    });
  }

  function changeMode(nextMode: Mode, skipAutoStart = true) {
    skipAutoStartRef.current = skipAutoStart;
    setMode(nextMode);
    setTotalSeconds(getTotalSeconds(nextMode));
    stopTimer();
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
        return pomoSettingsHardCoded.timers.focusTime;
      case "shortBreak":
        return pomoSettingsHardCoded.timers.shortBreak;
      case "longBreak":
        return pomoSettingsHardCoded.timers.longBreak;
    }
  }

  function startTimer() {
    setTotalSeconds((pv) => {
      if (pv <= 0) {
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
function createTaskCategory(name: string) {
  throw new Error("Function not implemented.");
}

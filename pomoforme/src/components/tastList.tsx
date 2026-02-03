import { useState } from "react";
import { TaskEditor } from "./taskEditor";

export type PomoTask = {
  id: number;
  taskName: string;
  actualPomos: number;
  estimatedPomos: number;
};

const pomoTasksDummies: PomoTask[] = [
  { id: 1, taskName: "React", actualPomos: 1, estimatedPomos: 4 },
  { id: 2, taskName: "C#", actualPomos: 1, estimatedPomos: 4 },
];

export type PomoTaskProps = {
  PomoTask: PomoTask[];
};

export function TaskList() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [pomoTasks, setPomoTasks] = useState(pomoTasksDummies);
  return (
    <div className="mt-4">
      {pomoTasks.map((pomoTask) => (
        <div key={pomoTask.id} className="card mt-2">
          <div className="card-body d-flex">
            <h5 className="card-title">{pomoTask.taskName}</h5>
            <div className="card-text-container d-flex ms-auto align-items-center">
              <p className="card-text mb-0 pe-3">{`${pomoTask.estimatedPomos} / ${pomoTask.actualPomos}`}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  pomoTask.id === openId
                    ? setOpenId(null)
                    : setOpenId(pomoTask.id)
                }
              >
                <i className="bi bi-three-dots-vertical"></i>
              </button>
            </div>
          </div>
          <div className={`collapse${pomoTask.id === openId ? " show" : ""}`}>
            <TaskEditor {...pomoTask}></TaskEditor>
          </div>
        </div>
      ))}

      <div
        className="my-3 py-2 border-light d-flex justify-content-center"
        style={{ borderStyle: "dotted" }}
      >
        <div
          className="justify-content-center d-flex align-items-center align-content-center text-light"
          onClick={() => {
            setPomoTasks((pomoTasks) => {
              return [...pomoTasks, newPomoTask];
            });
          }}
        >
          <button className="btn">
            <i className="bi bi-plus-circle me-2"></i>
            <h2 className="text-opacity-50 text-center h4 mb-0">Add task</h2>
          </button>
        </div>
      </div>
    </div>
  );
}

const newPomoTask: PomoTask = {
  actualPomos: 1,
  estimatedPomos: 2,
  id: 100,
  taskName: "Typescript",
};

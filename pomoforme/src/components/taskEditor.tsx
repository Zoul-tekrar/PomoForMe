import { useState } from "react";
import { NewPomoTask, PomoTask } from "./tastList";

export function TaskEditor(pomoTaskEdit: PomoTask | NewPomoTask) {
  const [pomoTask, setPomoTask] = useState(pomoTaskEdit);
  return (
    <div className="container">
      <div className="row w-25">
        <div className="col">
          <label className="form-label">Actual</label>
          <input
            type="text"
            id={`edit-actual-pomos-${pomoTask.id}`}
            value={pomoTask.actualPomos}
            onChange={(e) =>
              setPomoTask({
                ...pomoTask,
                actualPomos: Number(e.currentTarget.value) || 0,
              })
            }
            className="form-control"
          />
        </div>
        <div className="col">
          <label
            htmlFor={`edit-estimated-pomos-${pomoTask.id}`}
            className="form-label"
          >
            Estimated
          </label>
          <input
            type="text"
            id={`edit-estimated-pomos-${pomoTask.id}`}
            value={pomoTask.estimatedPomos}
            onChange={(e) =>
              setPomoTask({
                ...pomoTask,
                estimatedPomos: Number(e.currentTarget.value) || 0,
              })
            }
            className="form-control"
          />
        </div>
      </div>
      <div className="row my-4">
        <div className="col">
          <button className="btn btn-danger ps-1">
            <i className="bi bi-trash bg-danger me-2"></i>
            Delete
          </button>
        </div>
        <div className="col text-end">
          <div className="col">
            <button type="button" className="btn btn-light me-2">
              Cancel
            </button>
            <button type="button" className="btn btn-dark ">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

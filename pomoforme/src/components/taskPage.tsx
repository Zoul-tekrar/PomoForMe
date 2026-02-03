import { TaskList } from "./tastList";

export function TaskPage() {
  return (
    <div>
      <div className="row mt-4 border-bottom border-3 border-light">
        <div className="col text-start ms-0 ps-0">
          <h1 className="text-light">Tasks</h1>
        </div>
        <div className="col text-end ">
          <button type="button" className="btn btn-secondary ">
            <i className="bi bi-three-dots-vertical"></i>
          </button>
        </div>
      </div>

      <TaskList></TaskList>
    </div>
  );
}

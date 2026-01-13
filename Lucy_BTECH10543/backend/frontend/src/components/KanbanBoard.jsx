import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const columns = ["pending", "in-progress", "completed"];

export default function KanbanBoard({ tasks, onDragEnd }) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-4">
        {columns.map(col => (
          <Droppable droppableId={col} key={col}>
            {(p) => (
              <div ref={p.innerRef} {...p.droppableProps}>
                <h2 className="font-bold">{col.toUpperCase()}</h2>
                {tasks[col]?.map((task, i) => (
                  <Draggable key={task._id} draggableId={task._id} index={i}>
                    {(p) => (
                      <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}
                        className="bg-white p-2 my-2 rounded shadow">
                        {task.title}
                      </div>
                    )}
                  </Draggable>
                ))}
                {p.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}

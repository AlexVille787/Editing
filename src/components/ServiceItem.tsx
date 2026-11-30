import React from "react";
import { Service, DELETE_SERVICE, START_EDITING, CLEAR_FORM } from "../types";
import { useAppDispatch, useAppSelector } from "../store/hooks";

interface Props {
  service: Service;
}

export const ServiceItem: React.FC<Props> = ({ service }) => {
  const dispatch = useAppDispatch();
  const isEditing = useAppSelector(
    (state) => state.form.editingId === service.id,
  );

  const handleDelete = () => {
    dispatch({ type: DELETE_SERVICE, payload: { id: service.id } });

    if (isEditing) {
      dispatch({ type: CLEAR_FORM });
    }
  };

  const handleEdit = () => {
    dispatch({ type: START_EDITING, payload: { service } });
  };

  return (
    <li className={`service-item ${isEditing ? "editing" : ""}`}>
      <span className="service-info">
        {service.name} {service.price}
      </span>
      <div className="service-actions">
        <button onClick={handleEdit} title="Редактировать">
          ✏️
        </button>
        <button onClick={handleDelete} title="Удалить">
          ❌
        </button>
      </div>
    </li>
  );
};

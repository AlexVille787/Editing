import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  SET_FORM_FIELD,
  SET_VALIDATION_ERROR,
  CLEAR_FORM,
  ADD_SERVICE,
  UPDATE_SERVICE,
  CANCEL_EDITING,
} from "../types";
import { nanoid } from "nanoid";

export const ServiceForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form);

  const validateForm = (name: string, price: string) => {
    let isValid = true;

    if (!name.trim() || name.trim().length < 2) {
      dispatch({
        type: SET_VALIDATION_ERROR,
        payload: {
          field: "name",
          error: "Название должно содержать минимум 2 символа",
        },
      });
      isValid = false;
    } else {
      dispatch({
        type: SET_VALIDATION_ERROR,
        payload: { field: "name", error: "" },
      });
    }

    const numPrice = Number(price);
    if (!price.trim() || isNaN(numPrice) || numPrice <= 0) {
      dispatch({
        type: SET_VALIDATION_ERROR,
        payload: { field: "price", error: "Цена должна быть числом больше 0" },
      });
      isValid = false;
    } else {
      dispatch({
        type: SET_VALIDATION_ERROR,
        payload: { field: "price", error: "" },
      });
    }

    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(form.name, form.price)) return;

    const price = Number(form.price);

    if (form.editingId) {
      dispatch({
        type: UPDATE_SERVICE,
        payload: { id: form.editingId, name: form.name.trim(), price },
      });
    } else {
      dispatch({
        type: ADD_SERVICE,
        payload: { id: nanoid(), name: form.name.trim(), price },
      });
    }

    dispatch({ type: CLEAR_FORM });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch({
      type: SET_FORM_FIELD,
      payload: { field: name as "name" | "price", value },
    });
  };

  const handleCancel = () => {
    dispatch({ type: CANCEL_EDITING });
  };

  return (
    <form onSubmit={handleSubmit} className="service-form">
      <div className="form-group">
        <input
          type="text"
          name="name"
          placeholder="Название услуги"
          value={form.name}
          onChange={handleChange}
        />
        {form.errors.name && (
          <span className="error-text">{form.errors.name}</span>
        )}
      </div>
      <div className="form-group">
        <input
          type="text"
          name="price"
          placeholder="Цена"
          value={form.price}
          onChange={handleChange}
        />
        {form.errors.price && (
          <span className="error-text">{form.errors.price}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit">Save</button>
        {form.editingId && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>

      {form.editingId && (
        <p className="editing-mode-text">Режим редактирования: {form.name}</p>
      )}
    </form>
  );
};

export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface FormState {
  name: string;
  price: string;
  editingId: string | null;
  errors: {
    name?: string;
    price?: string;
  };
}

export interface RootState {
  services: {
    items: Service[];
  };
  form: FormState;
}

export const ADD_SERVICE = "ADD_SERVICE";
export const UPDATE_SERVICE = "UPDATE_SERVICE";
export const DELETE_SERVICE = "DELETE_SERVICE";

export const SET_FORM_FIELD = "SET_FORM_FIELD";
export const START_EDITING = "START_EDITING";
export const CANCEL_EDITING = "CANCEL_EDITING";
export const CLEAR_FORM = "CLEAR_FORM";
export const SET_VALIDATION_ERROR = "SET_VALIDATION_ERROR";

export interface AddServiceAction {
  type: typeof ADD_SERVICE;
  payload: { id: string; name: string; price: number }; // Добавили id сюда
}
export interface UpdateServiceAction {
  type: typeof UPDATE_SERVICE;
  payload: { id: string; name: string; price: number };
}
export interface DeleteServiceAction {
  type: typeof DELETE_SERVICE;
  payload: { id: string };
}
export interface SetFormFieldAction {
  type: typeof SET_FORM_FIELD;
  payload: { field: "name" | "price"; value: string };
}
export interface StartEditingAction {
  type: typeof START_EDITING;
  payload: { service: Service };
}
export interface CancelEditingAction {
  type: typeof CANCEL_EDITING;
}
export interface ClearFormAction {
  type: typeof CLEAR_FORM;
}
export interface SetValidationErrorAction {
  type: typeof SET_VALIDATION_ERROR;
  payload: { field: string; error: string };
}

export type AppAction =
  | AddServiceAction
  | UpdateServiceAction
  | DeleteServiceAction
  | SetFormFieldAction
  | StartEditingAction
  | CancelEditingAction
  | ClearFormAction
  | SetValidationErrorAction;

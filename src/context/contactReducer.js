import { ActionTypes } from "../actions/contactActions";

export const emptyContact = {
  id: "",
  name: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};

export const initialState = {
  contacts: [],
  contact: emptyContact,
  errors: {},
  editId: null,
  search: "",
  selectedIds: [],
  exitingIds: [],
  modal: {
    open: false,
    type: null,
    payload: null,
  },
  loading: false,
  error: null,
};

export function contactReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_CONTACTS:
      return { ...state, contacts: action.payload };

    case ActionTypes.ADD_CONTACT:
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };

    case ActionTypes.UPDATE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c,
        ),
      };

    case ActionTypes.DELETE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.filter((c) => c.id !== action.payload),
        selectedIds: state.selectedIds.filter((id) => id !== action.payload),
      };

    case ActionTypes.DELETE_CONTACTS:
      return {
        ...state,
        contacts: state.contacts.filter((c) => !action.payload.includes(c.id)),
        selectedIds: [],
      };

    case ActionTypes.SET_CONTACT_FORM:
      return { ...state, contact: action.payload };

    case ActionTypes.RESET_FORM:
      return {
        ...state,
        contact: emptyContact,
        editId: null,
        errors: {},
      };

    case ActionTypes.SET_EDIT_ID:
      return { ...state, editId: action.payload };

    case ActionTypes.SET_ERRORS:
      return { ...state, errors: action.payload };

    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        errors: { ...state.errors, [action.payload]: "" },
      };

    case ActionTypes.SET_SEARCH:
      return { ...state, search: action.payload };

    case ActionTypes.SET_SELECTED_IDS:
      return { ...state, selectedIds: action.payload };

    case ActionTypes.TOGGLE_SELECT: {
      const id = action.payload;
      const exists = state.selectedIds.includes(id);
      return {
        ...state,
        selectedIds: exists
          ? state.selectedIds.filter((i) => i !== id)
          : [...state.selectedIds, id],
      };
    }

    case ActionTypes.TOGGLE_SELECT_ALL: {
      const filteredIds = action.payload;
      const allSelected = filteredIds.every((id) =>
        state.selectedIds.includes(id),
      );

      if (allSelected) {
        return {
          ...state,
          selectedIds: state.selectedIds.filter(
            (id) => !filteredIds.includes(id),
          ),
        };
      }

      return {
        ...state,
        selectedIds: [...new Set([...state.selectedIds, ...filteredIds])],
      };
    }

    case ActionTypes.SET_EXITING_IDS:
      return { ...state, exitingIds: action.payload };

    case ActionTypes.ADD_EXITING_IDS:
      return {
        ...state,
        exitingIds: [...new Set([...state.exitingIds, ...action.payload])],
      };

    case ActionTypes.REMOVE_EXITING_IDS:
      return {
        ...state,
        exitingIds: state.exitingIds.filter(
          (id) => !action.payload.includes(id),
        ),
      };

    case ActionTypes.OPEN_MODAL:
      return {
        ...state,
        modal: {
          open: true,
          type: action.payload.type,
          payload: action.payload.payload,
        },
      };

    case ActionTypes.CLOSE_MODAL:
      return {
        ...state,
        modal: { open: false, type: null, payload: null },
      };

    case ActionTypes.SET_LOADING:
      return { ...state, loading: action.payload };

    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}

export const ActionTypes = {
  SET_CONTACTS: "SET_CONTACTS",
  ADD_CONTACT: "ADD_CONTACT",
  UPDATE_CONTACT: "UPDATE_CONTACT",
  DELETE_CONTACT: "DELETE_CONTACT",
  DELETE_CONTACTS: "DELETE_CONTACTS",

  SET_CONTACT_FORM: "SET_CONTACT_FORM",
  RESET_FORM: "RESET_FORM",
  SET_EDIT_ID: "SET_EDIT_ID",
  SET_ERRORS: "SET_ERRORS",
  CLEAR_ERROR: "CLEAR_ERROR",

  SET_SEARCH: "SET_SEARCH",
  SET_SELECTED_IDS: "SET_SELECTED_IDS",
  TOGGLE_SELECT: "TOGGLE_SELECT",
  TOGGLE_SELECT_ALL: "TOGGLE_SELECT_ALL",
  SET_EXITING_IDS: "SET_EXITING_IDS",
  ADD_EXITING_IDS: "ADD_EXITING_IDS",
  REMOVE_EXITING_IDS: "REMOVE_EXITING_IDS",

  OPEN_MODAL: "OPEN_MODAL",
  CLOSE_MODAL: "CLOSE_MODAL",

  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
};

export const setContacts = (contacts) => ({
  type: ActionTypes.SET_CONTACTS,
  payload: contacts,
});

export const addContact = (contact) => ({
  type: ActionTypes.ADD_CONTACT,
  payload: contact,
});

export const updateContact = (contact) => ({
  type: ActionTypes.UPDATE_CONTACT,
  payload: contact,
});

export const deleteContact = (id) => ({
  type: ActionTypes.DELETE_CONTACT,
  payload: id,
});

export const deleteContacts = (ids) => ({
  type: ActionTypes.DELETE_CONTACTS,
  payload: ids,
});

export const setContactForm = (contact) => ({
  type: ActionTypes.SET_CONTACT_FORM,
  payload: contact,
});

export const resetForm = () => ({
  type: ActionTypes.RESET_FORM,
});

export const setEditId = (id) => ({
  type: ActionTypes.SET_EDIT_ID,
  payload: id,
});

export const setErrors = (errors) => ({
  type: ActionTypes.SET_ERRORS,
  payload: errors,
});

export const clearError = (field) => ({
  type: ActionTypes.CLEAR_ERROR,
  payload: field,
});

export const setSearch = (term) => ({
  type: ActionTypes.SET_SEARCH,
  payload: term,
});

export const setSelectedIds = (ids) => ({
  type: ActionTypes.SET_SELECTED_IDS,
  payload: ids,
});

export const toggleSelect = (id) => ({
  type: ActionTypes.TOGGLE_SELECT,
  payload: id,
});

export const toggleSelectAll = (filteredIds) => ({
  type: ActionTypes.TOGGLE_SELECT_ALL,
  payload: filteredIds,
});

export const setExitingIds = (ids) => ({
  type: ActionTypes.SET_EXITING_IDS,
  payload: ids,
});

export const addExitingIds = (ids) => ({
  type: ActionTypes.ADD_EXITING_IDS,
  payload: ids,
});

export const removeExitingIds = (ids) => ({
  type: ActionTypes.REMOVE_EXITING_IDS,
  payload: ids,
});

export const openModal = (type, payload = null) => ({
  type: ActionTypes.OPEN_MODAL,
  payload: { type, payload },
});

export const closeModal = () => ({
  type: ActionTypes.CLOSE_MODAL,
});

export const setLoading = (isLoading) => ({
  type: ActionTypes.SET_LOADING,
  payload: isLoading,
});

export const setError = (error) => ({
  type: ActionTypes.SET_ERROR,
  payload: error,
});

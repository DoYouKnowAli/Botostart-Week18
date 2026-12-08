import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { contactReducer, initialState } from "./contactReducer";
import * as actions from "../actions/contactActions";
import * as api from "../services/contactService";

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [state, dispatch] = useReducer(contactReducer, initialState);
  const pendingFormDataRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      dispatch(actions.setLoading(true));
      try {
        const data = await api.fetchContacts();
        if (!cancelled) {
          dispatch(actions.setContacts(data));
          dispatch(actions.setError(null));
        }
      } catch (err) {
        if (!cancelled) {
          dispatch(actions.setError(err.message));
        }
      } finally {
        if (!cancelled) dispatch(actions.setLoading(false));
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const startEdit = useCallback((contactToEdit) => {
    dispatch(actions.setContactForm({ ...contactToEdit }));
    dispatch(actions.setEditId(contactToEdit.id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const cancelEdit = useCallback(() => {
    dispatch(actions.resetForm());
    pendingFormDataRef.current = null;
  }, []);

  const openSaveModal = useCallback((formData) => {
    pendingFormDataRef.current = formData;
    dispatch(actions.openModal("save"));
  }, []);

  const openDeleteOneModal = useCallback((id) => {
    dispatch(actions.openModal("delete-one", id));
  }, []);

  const openDeleteManyModal = useCallback(() => {
    if (state.selectedIds.length === 0) return;
    dispatch(actions.openModal("delete-many"));
  }, [state.selectedIds]);

  const confirmSave = useCallback(async () => {
    const formData = pendingFormDataRef.current;
    if (!formData) return;

    const cleaned = {
      name: formData.name.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
    };

    try {
      dispatch(actions.setLoading(true));

      if (state.editId) {
        const updated = await api.updateContactApi(state.editId, {
          ...cleaned,
          id: state.editId,
        });
        dispatch(actions.updateContact(updated));
      } else {
        const created = await api.createContact(cleaned);
        dispatch(actions.addContact(created));
      }

      dispatch(actions.resetForm());
      dispatch(actions.closeModal());
      pendingFormDataRef.current = null;
    } catch (err) {
      dispatch(actions.setError(err.message));
    } finally {
      dispatch(actions.setLoading(false));
    }
  }, [state.editId]);

  const confirmDeleteOne = useCallback(async () => {
    const id = state.modal.payload;
    dispatch(actions.addExitingIds([id]));
    dispatch(actions.closeModal());

    window.setTimeout(async () => {
      try {
        await api.deleteContactApi(id);
        dispatch(actions.deleteContact(id));
      } catch (err) {
        dispatch(actions.setError(err.message));
      } finally {
        dispatch(actions.removeExitingIds([id]));
      }
    }, 240);
  }, [state.modal.payload]);

  const confirmDeleteMany = useCallback(async () => {
    const idsToDelete = [...state.selectedIds];
    dispatch(actions.addExitingIds(idsToDelete));
    dispatch(actions.setSelectedIds([]));
    dispatch(actions.closeModal());

    window.setTimeout(async () => {
      try {
        await api.deleteContactsApi(idsToDelete);
        dispatch(actions.deleteContacts(idsToDelete));
      } catch (err) {
        dispatch(actions.setError(err.message));
      } finally {
        dispatch(actions.removeExitingIds(idsToDelete));
      }
    }, 240);
  }, [state.selectedIds]);

  const toggleSelect = useCallback((id) => {
    dispatch(actions.toggleSelect(id));
  }, []);

  const toggleSelectAll = useCallback((filteredContacts) => {
    const filteredIds = filteredContacts.map((c) => c.id);
    dispatch(actions.toggleSelectAll(filteredIds));
  }, []);

  const setSearch = useCallback((term) => {
    dispatch(actions.setSearch(term));
  }, []);

  const filteredContacts = state.contacts.filter((c) => {
    const term = state.search.toLowerCase().trim();
    if (!term) return true;

    const name = (c.name || "").toLowerCase().trim();
    const lastName = (c.lastName || "").toLowerCase().trim();
    const email = (c.email || "").toLowerCase().trim();
    const fullName = `${name} ${lastName}`.trim();

    return (
      name.includes(term) ||
      lastName.includes(term) ||
      fullName.includes(term) ||
      email.includes(term)
    );
  });

  const value = {
    ...state,
    filteredContacts,

    startEdit,
    cancelEdit,
    openSaveModal,
    openDeleteOneModal,
    openDeleteManyModal,
    confirmSave,
    confirmDeleteOne,
    confirmDeleteMany,
    closeModal: () => dispatch(actions.closeModal()),
    toggleSelect,
    toggleSelectAll,
    setSearch,
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
}

export function useContacts() {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error("useContacts must be used within a ContactProvider");
  }
  return ctx;
}

import ContactForm from "./ContactForm";
import ContactsList from "./ContactsList";
import Modal from "./Modal";
import { useContacts } from "../context/ContactContext";
import styles from "./Contacts.module.css";

function Contacts() {
  const {
    contact,
    editId,
    search,
    selectedIds,
    exitingIds,
    modal,
    loading,
    error,
    filteredContacts,
    contacts,
    startEdit,
    cancelEdit,
    openSaveModal,
    openDeleteOneModal,
    openDeleteManyModal,
    confirmSave,
    confirmDeleteOne,
    confirmDeleteMany,
    closeModal,
    toggleSelect,
    toggleSelectAll,
    setSearch,
  } = useContacts();

  const getModalContent = () => {
    switch (modal.type) {
      case "delete-one":
        return {
          title: "Delete contact?",
          message: "This contact will be permanently removed.",
          confirmText: "Delete",
          isDanger: true,
          onConfirm: confirmDeleteOne,
        };
      case "delete-many":
        return {
          title: "Delete selected contacts?",
          message: `You are about to delete ${selectedIds.length} contact(s). This cannot be undone.`,
          confirmText: "Delete all",
          isDanger: true,
          onConfirm: confirmDeleteMany,
        };
      case "save":
        return {
          title: editId ? "Update contact?" : "Add contact?",
          message: editId
            ? "Do you want to save the changes?"
            : "Do you want to add this new contact?",
          confirmText: editId ? "Update" : "Add",
          isDanger: false,
          onConfirm: confirmSave,
        };
      default:
        return null;
    }
  };

  const modalContent = getModalContent();

  return (
    <div className={styles.container}>
      <ContactForm
        defaultValues={editId ? contact : null}
        isEditing={!!editId}
        loading={loading}
        onValidSubmit={openSaveModal}
        onCancel={cancelEdit}
      />

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search by name, last name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {selectedIds.length > 0 && (
          <button
            className={styles.bulkDeleteBtn}
            onClick={openDeleteManyModal}
            disabled={loading}
          >
            Delete selected ({selectedIds.length})
          </button>
        )}
      </div>

      {error && (
        <div className={styles.errorBanner}>
          ⚠️ {error} — Make sure json-server is running on port 3001
        </div>
      )}

      <ContactsList
        contacts={filteredContacts}
        selectedIds={selectedIds}
        exitingIds={exitingIds}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={toggleSelectAll}
        onEdit={startEdit}
        onDelete={openDeleteOneModal}
        totalCount={contacts.length}
        searchActive={search.trim().length > 0}
      />

      {modal.open && modalContent && (
        <Modal
          title={modalContent.title}
          message={modalContent.message}
          confirmText={modalContent.confirmText}
          isDanger={modalContent.isDanger}
          onConfirm={modalContent.onConfirm}
          onCancel={closeModal}
        />
      )}
    </div>
  );
}

export default Contacts;

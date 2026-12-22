import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Search, ShieldCheck, Heart, UserPlus } from 'lucide-react';
import ContactCard from '../components/ContactCard';
import { getLocalContacts, saveLocalContacts } from '../services/dummyData';

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setContacts(getLocalContacts());
  }, []);

  const handleSaveContact = (e) => {
    e.preventDefault();
    if (!name || !relation || !phone) return;

    let updatedContacts;

    if (editingContact) {
      // Editing Mode
      updatedContacts = contacts.map((c) => {
        if (c.id === editingContact.id) {
          return { ...c, name, relation, phone, isFavorite };
        }
        return c;
      });
    } else {
      // Adding Mode
      const newContact = {
        id: Date.now().toString(),
        name,
        relation,
        phone,
        isFavorite,
      };
      updatedContacts = [newContact, ...contacts];
    }

    setContacts(updatedContacts);
    saveLocalContacts(updatedContacts);
    resetForm();
  };

  const handleToggleFavorite = (id) => {
    const updated = contacts.map((c) => {
      if (c.id === id) {
        return { ...c, isFavorite: !c.isFavorite };
      }
      return c;
    });
    setContacts(updated);
    saveLocalContacts(updated);
  };

  const handleEditClick = (contact) => {
    setEditingContact(contact);
    setName(contact.name);
    setRelation(contact.relation);
    setPhone(contact.phone);
    setIsFavorite(contact.isFavorite);
    setIsFormOpen(true);
  };

  const handleDeleteContact = (id) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated);
    saveLocalContacts(updated);
  };

  const resetForm = () => {
    setName('');
    setRelation('');
    setPhone('');
    setIsFavorite(false);
    setEditingContact(null);
    setIsFormOpen(false);
  };

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.relation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Helper Instructions panel */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 p-4 rounded-3xl flex items-center justify-between">
          <div className="flex items-center space-x-3 text-secondary text-xs font-semibold">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0 animate-pulse" />
            <p>Define trusted responders who will automatically retrieve live alert tracking tokens if SOS triggers.</p>
          </div>
          <button
            id="add-contact-trigger-btn"
            onClick={() => { resetForm(); setIsFormOpen(true); }}
            className="flex items-center space-x-1 py-2 px-4 rounded-full hero-gradient text-white text-xs font-bold shadow-md cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ADD NEW</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          <input
            id="contact-search-input"
            type="text"
            placeholder="Search by name or relation (e.g. Dad)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/75 backdrop-blur-md border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800 shadow-sm"
          />
        </div>

        {/* Contacts Container Grid */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold text-secondary/85 uppercase tracking-widest pl-1">
            Trusted Guardians ({filteredContacts.length})
          </h3>

          {filteredContacts.length === 0 ? (
            <div className="glass-card rounded-3xl p-8 text-center text-gray-400 border border-white/50 space-y-3">
              <UserPlus className="w-10 h-10 mx-auto stroke-1" />
              <p className="text-xs font-medium">No safety contacts match your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredContacts.map((contact) => (
                <div key={contact.id}>
                  <ContactCard
                    contact={contact}
                    onToggleFavorite={handleToggleFavorite}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteContact}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Modal overlay for Add / Edit */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white/95 backdrop-blur-md rounded-3xl p-6 max-w-sm w-full border border-primary/10 shadow-2xl relative space-y-4"
              >
                <button
                  id="close-contact-modal-btn"
                  onClick={resetForm}
                  className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="text-base font-extrabold text-gradient leading-none">
                  {editingContact ? 'Edit Trusted Contact' : 'Register Safety Contact'}
                </h3>

                <form onSubmit={handleSaveContact} className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-wider pl-0.5">
                      Contact Name
                    </label>
                    <input
                      id="modal-contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Saritha (Mom)"
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-gray-800 font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-wider pl-0.5">
                      Relationship
                    </label>
                    <input
                      id="modal-contact-relation"
                      type="text"
                      required
                      value={relation}
                      onChange={(e) => setRelation(e.target.value)}
                      placeholder="e.g. Mother, Sister, Friend"
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-gray-800 font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-wider pl-0.5">
                      Mobile Number (With Dial Code)
                    </label>
                    <input
                      id="modal-contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-gray-800 font-medium"
                    />
                  </div>

                  {/* Favorite switch toggle */}
                  <div className="flex items-center justify-between bg-primary/5 p-3 rounded-xl border border-primary/5">
                    <div className="flex items-center space-x-2">
                      <Heart className={`w-4 h-4 text-primary ${isFavorite ? 'fill-primary' : ''}`} />
                      <span className="text-xs font-bold text-gray-700">Add to Speed-Dial</span>
                    </div>
                    <input
                      id="modal-contact-fav-toggle"
                      type="checkbox"
                      checked={isFavorite}
                      onChange={(e) => setIsFavorite(e.target.checked)}
                      className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
                    />
                  </div>

                  <button
                    id="modal-contact-save-btn"
                    type="submit"
                    className="w-full py-3 rounded-xl hero-gradient text-white text-xs font-bold tracking-wider shadow cursor-pointer uppercase"
                  >
                    {editingContact ? 'Save Changes' : 'Register Contact'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

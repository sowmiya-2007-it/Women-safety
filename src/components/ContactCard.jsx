import { Star, Phone, Edit2, Trash2, User } from 'lucide-react';

export default function ContactCard({ 
  contact, 
  onToggleFavorite, 
  onEdit, 
  onDelete 
}) {
  
  const handleCall = () => {
    // Standard tel protocol anchor trigger
    window.location.href = `tel:${contact.phone}`;
  };

  return (
    <div className="glass-card rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:shadow-md border border-white/60">
      <div className="flex items-center space-x-3.5">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center text-primary font-bold">
          <User className="w-6 h-6 stroke-[2px]" />
        </div>
        <div>
          <div className="flex items-center space-x-1.5">
            <h3 className="font-semibold text-gray-800 text-sm md:text-base">
              {contact.name}
            </h3>
            {contact.isFavorite && (
              <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            )}
          </div>
          <p className="text-xs text-gray-500 font-medium">
            {contact.relation}
          </p>
          <p className="text-xs text-secondary font-mono font-medium mt-0.5">
            {contact.phone}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-1.5">
        <button
          id={`call-contact-${contact.id}`}
          onClick={handleCall}
          className="p-2 rounded-xl bg-green-50 hover:bg-green-100 text-green-600 transition-colors focus:outline-none"
          title="Call Guardian"
        >
          <Phone className="w-4 h-4" />
        </button>

        {onToggleFavorite && (
          <button
            id={`fav-contact-${contact.id}`}
            onClick={() => onToggleFavorite(contact.id)}
            className={`p-2 rounded-xl transition-colors focus:outline-none ${
              contact.isFavorite 
                ? 'bg-amber-50 hover:bg-amber-100 text-amber-500' 
                : 'bg-gray-50 hover:bg-gray-100 text-gray-400'
            }`}
            title="Toggle Favorite"
          >
            <Star className={`w-4 h-4 ${contact.isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}

        {onEdit && (
          <button
            id={`edit-contact-${contact.id}`}
            onClick={() => onEdit(contact)}
            className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-secondary transition-colors focus:outline-none"
            title="Edit Contact"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        )}

        {onDelete && (
          <button
            id={`delete-contact-${contact.id}`}
            onClick={() => onDelete(contact.id)}
            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-500 transition-colors focus:outline-none"
            title="Delete Contact"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

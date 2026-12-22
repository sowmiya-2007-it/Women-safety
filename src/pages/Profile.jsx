import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Phone, Mail, Heart, ShieldAlert, Edit2, Check, X, Camera } from 'lucide-react';
import { getLocalProfile, saveLocalProfile, getLocalContacts } from '../services/dummyData';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  // Editable Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');
  const [allergies, setAllergies] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    const data = getLocalProfile();
    setProfile(data);
    setEmergencyContacts(getLocalContacts());

    // Populate form fields
    setName(data.name);
    setPhone(data.phone);
    setEmail(data.email);
    setBloodGroup(data.bloodGroup);
    setMedicalConditions(data.medicalConditions);
    setAllergies(data.allergies);
    setAvatar(data.avatar);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    if (!profile) return;

    const updatedProfile = {
      name,
      phone,
      email,
      bloodGroup,
      medicalConditions,
      allergies,
      avatar,
    };

    setProfile(updatedProfile);
    saveLocalProfile(updatedProfile);
    setIsEditing(false);
  };

  const handleAvatarUpload = () => {
    alert('Simulating camera avatar uploads. Firebase Storage will handle this later!');
  };

  if (!profile) return null;

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Profile Header Visual Card */}
        <div className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col md:flex-row items-center gap-6 relative">
          
          <button
            id="profile-edit-toggle-btn"
            onClick={() => setIsEditing(!isEditing)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors focus:outline-none cursor-pointer"
            title={isEditing ? 'Cancel Edit' : 'Edit Profile'}
          >
            {isEditing ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          </button>

          {/* Profile Picture */}
          <div className="relative group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-primary/10 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
              <img 
                src={avatar} 
                alt="Profile Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {isEditing && (
              <button
                id="profile-avatar-upload-btn"
                onClick={handleAvatarUpload}
                className="absolute inset-0 bg-black/40 text-white rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Camera className="w-6 h-6" />
              </button>
            )}
          </div>

          <div className="text-center md:text-left space-y-1.5 w-full md:w-auto">
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight leading-none">
              {profile.name}
            </h2>
            <p className="text-xs text-gray-500 font-medium">Active Security Transceiver Node</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
              <span className="inline-flex items-center space-x-1 py-1 px-2.5 bg-rose-500/10 text-rose-500 rounded-full text-[10px] font-bold uppercase tracking-wider border border-rose-500/10">
                <Heart className="w-3 h-3 fill-rose-500" />
                <span>{profile.bloodGroup}</span>
              </span>
              <span className="inline-flex items-center space-x-1 py-1 px-2.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider border border-primary/10">
                <ShieldAlert className="w-3 h-3" />
                <span>Guardian Shield active</span>
              </span>
            </div>
          </div>
        </div>

        {/* Read / Edit Form panels */}
        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.div
              key="profile-edit-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <form onSubmit={handleSave} className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl space-y-4">
                <div className="border-b border-gray-100 pb-2">
                  <h3 className="text-sm font-bold text-secondary uppercase tracking-wider">Modify Personal details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                    <input 
                      id="profile-edit-name"
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Mobile Number</label>
                    <input 
                      id="profile-edit-phone"
                      type="tel" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Student Email</label>
                    <input 
                      id="profile-edit-email"
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Blood Group Type</label>
                    <input 
                      id="profile-edit-blood"
                      type="text" 
                      value={bloodGroup} 
                      onChange={(e) => setBloodGroup(e.target.value)} 
                      placeholder="O+ Positive"
                      className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Medical Conditions (For Trauma Crews)</label>
                  <textarea 
                    id="profile-edit-conditions"
                    value={medicalConditions} 
                    onChange={(e) => setMedicalConditions(e.target.value)} 
                    rows={2}
                    className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Allergic Warnings</label>
                  <input 
                    id="profile-edit-allergies"
                    type="text" 
                    value={allergies} 
                    onChange={(e) => setAllergies(e.target.value)} 
                    className="w-full p-2.5 bg-gray-50 border border-primary/5 rounded-xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                  />
                </div>

                <button
                  id="profile-save-btn"
                  type="submit"
                  className="w-full py-3 rounded-2xl hero-gradient text-white text-xs font-bold tracking-wider shadow cursor-pointer uppercase flex items-center justify-center space-x-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>SAVE SECURED UPDATES</span>
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="profile-read-only"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Medical telemetry info card */}
              <div className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl space-y-4">
                <div className="border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-extrabold text-secondary uppercase tracking-widest pl-0.5">Emergency Trauma Parameters</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-rose-50/20 border border-rose-100/10 rounded-2xl flex items-start space-x-3 text-xs">
                    <div className="p-2 bg-rose-500 text-white rounded-lg shrink-0 mt-0.5">
                      <Heart className="w-4.5 h-4.5 fill-white" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">BLOOD GROUP</span>
                      <span className="font-extrabold text-gray-800">{profile.bloodGroup}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-amber-50/20 border border-amber-100/10 rounded-2xl flex items-start space-x-3 text-xs">
                    <div className="p-2 bg-amber-500 text-white rounded-lg shrink-0 mt-0.5">
                      <ShieldAlert className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">MEDICAL CONDITIONS</span>
                      <p className="font-semibold text-gray-700 leading-relaxed mt-0.5">{profile.medicalConditions}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-50/50 rounded-2xl border border-gray-100 text-xs">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">ALLERGIES</span>
                  <p className="font-semibold text-gray-700 leading-relaxed mt-0.5">{profile.allergies}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="flex items-center space-x-2 text-gray-600 bg-white/40 p-2.5 rounded-xl border border-gray-100">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="font-medium">{profile.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 bg-white/40 p-2.5 rounded-xl border border-gray-100">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="font-medium font-mono">{profile.phone}</span>
                  </div>
                </div>
              </div>

              {/* Primary emergency contacts display */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold text-secondary/85 uppercase tracking-widest pl-1">Primary Responders</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {emergencyContacts.slice(0, 2).map((ec) => (
                    <div key={ec.id} className="p-3 bg-white/70 border border-white/80 rounded-2xl flex items-center justify-between text-xs shadow-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                          <User className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{ec.name}</p>
                          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{ec.relation}</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-secondary font-mono font-bold bg-gray-50 px-2 py-1 rounded">{ec.phone}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

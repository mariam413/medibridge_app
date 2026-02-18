
import React, { useState } from 'react';
import { Doctor } from '../types';

interface DoctorProfileProps {
  doctor: Doctor;
  onBack: () => void;
}

const DoctorProfile: React.FC<DoctorProfileProps> = ({ doctor, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(doctor.bio || '');

  const handleSave = () => {
    // In a real app, this would be an API call
    setIsEditing(false);
    alert('Profile updated locally!');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="flex items-center space-x-3 mb-2">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-200 bg-slate-100 rounded-xl transition-colors text-slate-600 shadow-sm"
          aria-label="Go back"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Professional Profile</h2>
      </div>

      <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-24 h-24 bg-emerald-50 rounded-3xl overflow-hidden border-4 border-emerald-100 shadow-inner">
              <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${doctor.name}`} className="w-full h-full" alt="" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-4 border-white rounded-full ${doctor.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">{doctor.name}</h3>
            <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider">{doctor.specialty}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-y py-6">
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Experience</p>
            <p className="text-sm font-bold text-slate-900">{doctor.experience}</p>
          </div>
          <div className="text-center border-x">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Rating</p>
            <p className="text-sm font-bold text-slate-900">★ {doctor.rating}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Sessions</p>
            <p className="text-sm font-bold text-slate-900">{doctor.totalConsultations || '0'}+</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-slate-900 text-sm">Biography</h4>
            {!isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
              >
                Edit
              </button>
            )}
          </div>
          {isEditing ? (
            <div className="space-y-3">
              <textarea 
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs min-h-[120px] focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Write a brief professional bio..."
              />
              <div className="flex space-x-2">
                <button 
                  onClick={handleSave}
                  className="flex-1 bg-emerald-600 text-white py-3 rounded-xl text-xs font-bold shadow-lg shadow-emerald-100 active:scale-95 transition-all"
                >
                  Save Changes
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 bg-slate-100 text-slate-600 py-3 rounded-xl text-xs font-bold active:scale-95 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed italic">
              {bio || 'No biography added yet. Update your profile to help patients know you better.'}
            </p>
          )}
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 text-sm">Professional Details</h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <span className="text-lg">🏥</span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Hospital / Clinic</p>
                <p className="text-xs font-medium text-slate-700">{doctor.hospital || 'Private Practice'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-lg">🎓</span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Education</p>
                <div className="space-y-1 mt-1">
                  {doctor.education?.map((edu, i) => (
                    <p key={i} className="text-xs font-medium text-slate-700">• {edu}</p>
                  )) || <p className="text-xs text-slate-400 italic">No education details listed.</p>}
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-lg">🗣️</span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Languages</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {doctor.languages?.map((lang, i) => (
                    <span key={i} className="bg-slate-100 text-slate-600 text-[9px] px-2 py-0.5 rounded-md font-bold">
                      {lang}
                    </span>
                  )) || <p className="text-xs text-slate-400 italic">No languages listed.</p>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <button 
            onClick={() => alert('Verification status: LEVEL 3 (Verified Physician)')}
            className="w-full flex items-center justify-center space-x-2 bg-blue-50 text-blue-700 py-4 rounded-2xl font-bold text-sm hover:bg-blue-100 transition-colors"
          >
            <span>✅</span>
            <span>Uganda Medical Board Verified</span>
          </button>
        </div>
      </div>
      
      <div className="bg-slate-900 p-6 rounded-3xl text-white space-y-4">
        <h4 className="font-bold text-sm">Account Settings</h4>
        <div className="space-y-3">
          <button className="w-full flex justify-between items-center text-xs text-slate-400 hover:text-white transition-colors">
            <span>Change Phone Number</span>
            <span>➔</span>
          </button>
          <button className="w-full flex justify-between items-center text-xs text-slate-400 hover:text-white transition-colors">
            <span>Notification Preferences</span>
            <span>➔</span>
          </button>
          <button className="w-full flex justify-between items-center text-xs text-red-400 hover:text-red-300 transition-colors">
            <span>Delete Account</span>
            <span>➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;

import React from "react";
import { FaEnvelope, FaPhone, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const FacultyProfile = () => {
  return (
    <div className="flex justify-center items-start min-h-screen bg-gradient-to-br from-purple-800 to-gray-900 pt-16">
      <div className="bg-white/10 backdrop-blur-lg shadow-lg rounded-xl p-15 mt-15 w-full max-w-lg text-white">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">👨‍🏫</div>
          <h2 className="text-2xl font-bold">My Profile</h2>
          <p className="text-gray-300">faculty@gmail.com</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-purple-400" />
            <span>Email: sangitapatil@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <FaPhone className="text-purple-400" />
            <span>Contact: +91 9876543210</span>
          </div>
          <div className="flex items-center gap-3">
            <FaCalendarAlt className="text-purple-400" />
            <span>Date of Joining: 15 July 2018</span>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-purple-400" />
            <span>Address: GPA, Pune, Maharashtra</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyProfile;
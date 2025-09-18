import React from 'react';
import { Users, Plus, Phone, Mail, MapPin } from 'lucide-react';

const Contacts = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Users className="h-6 w-6 text-teal-600" />
          <h1 className="text-2xl font-bold text-gray-900">Family Contacts</h1>
        </div>
        <button className="flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          Add Contact
        </button>
      </div>

      {/* Coming Soon Message */}
      <div className="text-center py-12">
        <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Contacts Directory Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          Keep all your family's important contacts organized in one place.
        </p>
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-3">Planned Features:</h4>
            <ul className="text-sm text-gray-600 space-y-2 text-left">
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-teal-600" />
                Phone numbers & emergency contacts
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-teal-600" />
                Email addresses
              </li>
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-teal-600" />
                Addresses & locations
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
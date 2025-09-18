import React from 'react';
import { Camera, Plus, Heart, Download } from 'lucide-react';

const PhotoGallery = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Camera className="h-6 w-6 text-pink-600" />
          <h1 className="text-2xl font-bold text-gray-900">Family Photos</h1>
        </div>
        <button className="flex items-center px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          Upload Photos
        </button>
      </div>

      {/* Coming Soon Message */}
      <div className="text-center py-12">
        <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Photo Gallery Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          Share and organize your family's precious memories in a beautiful photo gallery.
        </p>
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-3">Planned Features:</h4>
            <ul className="text-sm text-gray-600 space-y-2 text-left">
              <li className="flex items-center">
                <Camera className="h-4 w-4 mr-2 text-pink-600" />
                Photo uploads & albums
              </li>
              <li className="flex items-center">
                <Heart className="h-4 w-4 mr-2 text-pink-600" />
                Comments & reactions
              </li>
              <li className="flex items-center">
                <Download className="h-4 w-4 mr-2 text-pink-600" />
                Download & sharing options
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoGallery;
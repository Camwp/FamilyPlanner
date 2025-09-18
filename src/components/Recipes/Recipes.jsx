import React from 'react';
import { ChefHat, Plus, Clock, Users, Star } from 'lucide-react';

const Recipes = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <ChefHat className="h-6 w-6 text-amber-600" />
          <h1 className="text-2xl font-bold text-gray-900">Family Recipes</h1>
        </div>
        <button className="flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          Add Recipe
        </button>
      </div>

      {/* Coming Soon Message */}
      <div className="text-center py-12">
        <ChefHat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Recipe Collection Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          Store and organize your family's favorite recipes with photos and detailed instructions.
        </p>
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-3">Planned Features:</h4>
            <ul className="text-sm text-gray-600 space-y-2 text-left">
              <li className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-amber-600" />
                Prep & cook times
              </li>
              <li className="flex items-center">
                <Users className="h-4 w-4 mr-2 text-amber-600" />
                Serving sizes & scaling
              </li>
              <li className="flex items-center">
                <Star className="h-4 w-4 mr-2 text-amber-600" />
                Family ratings & favorites
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
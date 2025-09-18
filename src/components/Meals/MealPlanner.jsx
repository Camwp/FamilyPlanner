import React from 'react';
import { ChefHat, Calendar, Plus, Utensils } from 'lucide-react';

const MealPlanner = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <ChefHat className="h-6 w-6 text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-900">Meal Planner</h1>
        </div>
        <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          Plan Meal
        </button>
      </div>

      {/* Coming Soon Message */}
      <div className="text-center py-12">
        <ChefHat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Meal Planning Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          Plan your family's meals for the week with our upcoming meal planning feature.
        </p>
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-3">Planned Features:</h4>
            <ul className="text-sm text-gray-600 space-y-2 text-left">
              <li className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-indigo-600" />
                Weekly meal calendar
              </li>
              <li className="flex items-center">
                <Utensils className="h-4 w-4 mr-2 text-indigo-600" />
                Recipe integration
              </li>
              <li className="flex items-center">
                <Plus className="h-4 w-4 mr-2 text-indigo-600" />
                Auto-generate shopping lists
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;
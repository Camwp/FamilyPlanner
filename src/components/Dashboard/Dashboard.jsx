import React, { useState, useEffect, useContext } from 'react';
import { Calendar, ShoppingCart, CheckSquare, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthContext from '../../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    upcomingEvents: 0,
    shoppingLists: 0,
    todoTasks: 0,
    journalEntries: 0
  });

  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    {
      title: 'View Calendar',
      description: 'Check family events and appointments',
      icon: Calendar,
      href: '/calendar',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Shopping Lists',
      description: 'Manage family shopping needs',
      icon: ShoppingCart,
      href: '/shopping',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'To-Do Lists',
      description: 'Track family tasks and chores',
      icon: CheckSquare,
      href: '/todos',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Family Journal',
      description: 'Share memories and updates',
      icon: BookOpen,
      href: '/journal',
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {getCurrentTime()}, {user?.firstName}!
            </h1>
            <p className="text-gray-600 mt-1">
              Welcome back to your family dashboard. Here's what's happening today.
            </p>
          </div>
          <div className="hidden md:flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-1" />
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.upcomingEvents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Shopping Lists</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.shoppingLists}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CheckSquare className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.todoTasks}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Journal Entries</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.journalEntries}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                to={action.href}
                className={`${action.color} text-white p-6 rounded-lg shadow-sm transition-colors duration-150`}
              >
                <Icon className="h-8 w-8 mb-3" />
                <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                <p className="text-sm opacity-90">{action.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex-shrink-0">
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-900">Welcome to your new Family Planner!</p>
              <p className="text-xs text-gray-500">Get started by creating your first event, list, or journal entry.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
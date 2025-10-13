import React from 'react';
import { Clock, MapPin, Users } from 'lucide-react';
import Card from '../../components/common/Card';

const TeacherTimetable: React.FC = () => {
  const timetable = [
    {
      day: 'Monday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', students: 35 },
        { time: '11:00 AM - 12:00 PM', subject: 'Mathematics', class: 'Grade 9-A', room: 'Room 102', students: 30 },
        { time: '2:00 PM - 3:00 PM', subject: 'Mathematics', class: 'Grade 10-B', room: 'Room 101', students: 32 },
      ]
    },
    {
      day: 'Tuesday',
      classes: [
        { time: '10:00 AM - 11:00 AM', subject: 'Mathematics', class: 'Grade 11-A', room: 'Room 103', students: 28 },
        { time: '12:00 PM - 1:00 PM', subject: 'Mathematics', class: 'Grade 9-B', room: 'Room 102', students: 29 },
      ]
    },
    {
      day: 'Wednesday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', students: 35 },
        { time: '11:00 AM - 12:00 PM', subject: 'Mathematics', class: 'Grade 9-A', room: 'Room 102', students: 30 },
        { time: '2:00 PM - 3:00 PM', subject: 'Mathematics', class: 'Grade 10-B', room: 'Room 101', students: 32 },
      ]
    },
    {
      day: 'Thursday',
      classes: [
        { time: '10:00 AM - 11:00 AM', subject: 'Mathematics', class: 'Grade 11-A', room: 'Room 103', students: 28 },
        { time: '12:00 PM - 1:00 PM', subject: 'Mathematics', class: 'Grade 9-B', room: 'Room 102', students: 29 },
      ]
    },
    {
      day: 'Friday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', students: 35 },
        { time: '11:00 AM - 12:00 PM', subject: 'Mathematics', class: 'Grade 9-A', room: 'Room 102', students: 30 },
        { time: '2:00 PM - 3:00 PM', subject: 'Mathematics', class: 'Grade 10-B', room: 'Room 101', students: 32 },
      ]
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Timetable</h1>
        <p className="text-gray-600 mt-1">View your weekly class schedule</p>
      </div>

      <div className="space-y-6">
        {timetable.map((day, dayIndex) => (
          <Card key={dayIndex}>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">{day.day}</h2>
            <div className="space-y-3">
              {day.classes.map((cls, classIndex) => (
                <div key={classIndex} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-blue-600">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">{cls.time}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="text-sm">{cls.room}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Users className="w-4 h-4 mr-1" />
                          <span className="text-sm">{cls.students} students</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <h3 className="font-semibold text-gray-900">{cls.subject}</h3>
                        <p className="text-sm text-gray-600">{cls.class}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeacherTimetable;




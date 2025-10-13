import React, { useState } from 'react';
import { Calendar, Clock, Users, BookOpen } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';

const ScheduleExam: React.FC = () => {
  const [formData, setFormData] = useState({
    examName: '',
    subject: '',
    class: '',
    date: '',
    startTime: '',
    duration: '',
    totalMarks: '',
    description: '',
  });

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology', 'History'];
  const classes = ['Grade 9-A', 'Grade 9-B', 'Grade 10-A', 'Grade 10-B', 'Grade 11-A', 'Grade 11-B', 'Grade 12-A', 'Grade 12-B'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Exam scheduled:', formData);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Schedule Exam</h1>
        <p className="text-gray-600 mt-1">Create and schedule examinations for your classes</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Exam Name"
              name="examName"
              value={formData.examName}
              onChange={handleChange}
              placeholder="e.g., Midterm Mathematics Exam"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:ring-blue-500"
                required
              >
                <option value="">Select Subject</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:ring-blue-500"
                required
              >
                <option value="">Select Class</option>
                {classes.map((cls) => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            <Input
              label="Exam Date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <Input
              label="Start Time"
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              required
            />

            <Input
              label="Duration (minutes)"
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="120"
              required
            />

            <Input
              label="Total Marks"
              type="number"
              name="totalMarks"
              value={formData.totalMarks}
              onChange={handleChange}
              placeholder="100"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter exam instructions and topics covered..."
            />
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit">
              Schedule Exam
            </Button>
          </div>
        </form>
      </Card>

      {/* Recent Exams */}
      <Card className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Exams</h2>
        <div className="space-y-4">
          {[
            { name: 'Mathematics Midterm', subject: 'Mathematics', class: 'Grade 10-A', date: '2025-10-25', time: '9:00 AM', duration: '3 hours' },
            { name: 'Physics Unit Test', subject: 'Physics', class: 'Grade 10-A', date: '2025-10-27', time: '10:00 AM', duration: '2 hours' },
            { name: 'English Literature', subject: 'English', class: 'Grade 10-B', date: '2025-10-20', time: '9:00 AM', duration: '2 hours' },
          ].map((exam, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{exam.name}</h3>
                  <p className="text-sm text-gray-600">{exam.subject} - {exam.class}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {exam.date}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {exam.time}
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {exam.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ScheduleExam;




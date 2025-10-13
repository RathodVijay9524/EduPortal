import React, { useState } from 'react';
import { Send, MessageCircle, User, Clock, Phone, Mail } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';

const ParentMessages: React.FC = () => {
  const [newMessage, setNewMessage] = useState('');
  const [selectedConversation, setSelectedConversation] = useState(1);

  const conversations = [
    {
      id: 1,
      name: 'Mr. Sharma',
      role: 'Mathematics Teacher',
      lastMessage: 'Advait is performing very well in Mathematics. Keep up the good work!',
      time: '2 hours ago',
      unread: 2,
      avatar: 'MS',
      phone: '+91 98765 43210',
      email: 'sharma@school.com'
    },
    {
      id: 2,
      name: 'Ms. Patel',
      role: 'Physics Teacher',
      lastMessage: 'Please remind Advait about the upcoming physics assignment',
      time: '1 day ago',
      unread: 0,
      avatar: 'MP',
      phone: '+91 98765 43211',
      email: 'patel@school.com'
    },
    {
      id: 3,
      name: 'Dr. Singh',
      role: 'Chemistry Teacher',
      lastMessage: 'Great improvement in chemistry lab work!',
      time: '3 hours ago',
      unread: 1,
      avatar: 'DS',
      phone: '+91 98765 43212',
      email: 'singh@school.com'
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'Mr. Sharma',
      content: 'Good morning! I wanted to update you about Advait\'s progress in Mathematics.',
      time: '10:30 AM',
      isOwn: false
    },
    {
      id: 2,
      sender: 'You',
      content: 'Good morning Mr. Sharma! Thank you for reaching out. How is he doing?',
      time: '10:35 AM',
      isOwn: true
    },
    {
      id: 3,
      sender: 'Mr. Sharma',
      content: 'Advait is performing excellently! He scored 95% in the last test and actively participates in class discussions. His problem-solving skills have improved significantly.',
      time: '10:40 AM',
      isOwn: false
    },
    {
      id: 4,
      sender: 'You',
      content: 'That\'s wonderful to hear! Thank you for the feedback. Is there anything specific we should focus on at home?',
      time: '10:45 AM',
      isOwn: true
    },
    {
      id: 5,
      sender: 'Mr. Sharma',
      content: 'Continue with regular practice. The current topics are quite challenging, so consistent homework completion is important.',
      time: '10:50 AM',
      isOwn: false
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600 mt-1">Communicate with teachers about your child's progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Teachers</h2>
          <div className="space-y-2">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedConversation === conversation.id
                    ? 'bg-blue-50 border border-blue-200'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                    {conversation.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {conversation.name}
                      </p>
                      {conversation.unread > 0 && (
                        <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">{conversation.role}</p>
                    <p className="text-xs text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
                    <p className="text-xs text-gray-400 mt-1">{conversation.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Messages */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            {/* Message Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  {conversations.find(c => c.id === selectedConversation)?.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {conversations.find(c => c.id === selectedConversation)?.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {conversations.find(c => c.id === selectedConversation)?.role}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages List */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.isOwn
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.isOwn ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} icon={<Send className="w-5 h-5" />}>
                  Send
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" icon={<MessageCircle className="w-5 h-5" />}>
            Send Message to All Teachers
          </Button>
          <Button variant="outline" icon={<Phone className="w-5 h-5" />}>
            Schedule Parent-Teacher Meeting
          </Button>
          <Button variant="outline" icon={<Mail className="w-5 h-5" />}>
            Send Email to Principal
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ParentMessages;




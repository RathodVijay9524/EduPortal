import React, { useState } from 'react';
import { DollarSign, Calendar, CreditCard, Download, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const ParentFees: React.FC = () => {
  const [activeTab, setActiveTab] = useState('current');

  const currentFees = [
    {
      id: 1,
      feeType: 'Monthly Fee',
      amount: 5000,
      dueDate: '2025-10-15',
      paidAmount: 0,
      status: 'Pending',
      description: 'Monthly tuition fee for October 2025',
      student: 'Advait Desai'
    },
    {
      id: 2,
      feeType: 'Library Fee',
      amount: 500,
      dueDate: '2025-10-20',
      paidAmount: 0,
      status: 'Pending',
      description: 'Annual library membership fee',
      student: 'Advait Desai'
    },
    {
      id: 3,
      feeType: 'Sports Fee',
      amount: 1000,
      dueDate: '2025-10-25',
      paidAmount: 500,
      status: 'Partial',
      description: 'Sports equipment and facility fee',
      student: 'Advait Desai'
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      feeType: 'Monthly Fee',
      amount: 5000,
      paidAmount: 5000,
      paymentDate: '2025-09-15',
      paymentMethod: 'Online Transfer',
      status: 'Paid',
      transactionId: 'TXN123456789',
      student: 'Advait Desai'
    },
    {
      id: 2,
      feeType: 'Exam Fee',
      amount: 1000,
      paidAmount: 1000,
      paymentDate: '2025-09-10',
      paymentMethod: 'Credit Card',
      status: 'Paid',
      transactionId: 'TXN123456788',
      student: 'Advait Desai'
    },
    {
      id: 3,
      feeType: 'Transport Fee',
      amount: 2000,
      paidAmount: 2000,
      paymentDate: '2025-09-05',
      paymentMethod: 'Bank Transfer',
      status: 'Paid',
      transactionId: 'TXN123456787',
      student: 'Advait Desai'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge variant="success">Paid</Badge>;
      case 'Partial':
        return <Badge variant="warning">Partial</Badge>;
      case 'Pending':
        return <Badge variant="info">Pending</Badge>;
      case 'Overdue':
        return <Badge variant="error">Overdue</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  // Calculate totals
  const totalPending = currentFees.reduce((sum, fee) => sum + (fee.amount - fee.paidAmount), 0);
  const totalPaid = paymentHistory.reduce((sum, payment) => sum + payment.paidAmount, 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Child's Fees</h1>
        <p className="text-gray-600 mt-1">Manage fee payments for your child</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Paid</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalPaid.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Amount</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalPending.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{paymentHistory.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Payment Rate</p>
              <p className="text-2xl font-bold text-gray-900">85%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('current')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'current'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Current Fees
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'history'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Payment History
            </button>
          </nav>
        </div>
      </div>

      {/* Current Fees */}
      {activeTab === 'current' && (
        <div className="space-y-4">
          {currentFees.map((fee) => (
            <Card key={fee.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{fee.feeType}</h3>
                    {getStatusBadge(fee.status)}
                  </div>
                  <p className="text-gray-600 mb-3">{fee.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Student</p>
                      <p className="text-sm font-semibold text-gray-900">{fee.student}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="text-lg font-semibold text-gray-900">₹{fee.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Paid Amount</p>
                      <p className="text-lg font-semibold text-gray-900">₹{fee.paidAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Due Date</p>
                      <p className="text-lg font-semibold text-gray-900">{fee.dueDate}</p>
                    </div>
                  </div>
                  {fee.status !== 'Paid' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 mb-2">
                        Remaining: ₹{(fee.amount - fee.paidAmount).toLocaleString()}
                      </p>
                      <div className="flex space-x-3">
                        <Button size="sm" icon={<CreditCard className="w-4 h-4" />}>
                          Pay Now
                        </Button>
                        <Button size="sm" variant="outline" icon={<Download className="w-4 h-4" />}>
                          Download Invoice
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Payment History */}
      {activeTab === 'history' && (
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fee Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paymentHistory.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{payment.feeType}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{payment.student}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      ₹{payment.paidAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{payment.paymentDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{payment.paymentMethod}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600 font-mono text-sm">
                      {payment.transactionId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(payment.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button size="sm" variant="outline" icon={<Download className="w-4 h-4" />}>
                        Receipt
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default ParentFees;




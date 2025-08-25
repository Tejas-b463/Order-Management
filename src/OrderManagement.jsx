import { ChevronLeft } from 'lucide-react';

const OrderManagement = () => {
  const renderOrderCard = (order, status) => (
    <div key={`${order.id}-${order.orderNumber}-${Math.random()}`} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-4">
      {/* Order Header */}
      <div className="flex items-center justify-between p-3 sm:p-4 pb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-0.5">{order.id}</h3>
          <p className="text-xs text-gray-500 mb-0.5">Order {order.orderNumber}</p>
          <p className="text-xs text-gray-500">{order.time}</p>
        </div>
        <div className="text-right">
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${status === 'New' ? 'bg-red-500 text-white' :
            status === 'Process' ? 'bg-yellow-500 text-white' :
              'bg-green-500 text-white'
            }`}>
            {status}
          </span>
          <p className="text-xs text-gray-500 mt-1.5 hidden sm:block">{order.duration}</p>
        </div>
      </div>

      {/* Order Items */}
      <div className="px-3 sm:px-4 pb-4 space-y-2.5">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.type}</p>
            </div>
            <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold ml-2 ${status === 'New' ? 'bg-red-500 text-white' :
              status === 'Process' ? 'bg-yellow-500 text-white' :
                'bg-green-500 text-white'
              }`}>
              {item.count}
            </span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 p-3 sm:p-4 pt-3 border-t border-gray-100">
        <button className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer text-xs sm:text-sm font-medium">
          Cancel
        </button>
        <button className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 cursor-pointer bg-orange-100 text-orange-800 rounded-lg hover:bg-orange-200 transition-colors text-xs sm:text-sm font-medium">
          {status === 'New' ? 'Start Preparing' : status === 'Process' ? 'Done' : 'Cancel'}
        </button>
      </div>
    </div>
  );

  const orders = [
    // New Orders
    {
      id: 'Table-108',
      orderNumber: '#12348',
      time: '12:02 PM',
      duration: '20 mins 47 secs',
      status: 'New',
      items: [
        { name: '3 x Pastry', count: 3, type: 'Regular' },
        { name: '2 x Fruit Custard', count: 2, type: 'Regular' },
        { name: '2 x Butter Naan', count: 2, type: 'Regular' },
        { name: '2 x Chicken wings', count: 2, type: 'Regular' },
        { name: '2 x Milkshake', count: 2, type: 'Regular' }
      ]
    },
    {
      id: 'Table-108',
      orderNumber: '#12349',
      time: '12:05 PM',
      duration: '18 mins 32 secs',
      status: 'New',
      items: [
        { name: '3 x Pastry', count: 3, type: 'Regular' },
        { name: '2 x Fruit Custard', count: 2, type: 'Regular' }
      ]
    },
    // Process Orders
    {
      id: 'Table-108',
      orderNumber: '#12350',
      time: '11:58 PM',
      duration: '25 mins 12 secs',
      status: 'Process',
      items: [
        { name: '3 x Pastry', count: 3, type: 'Regular' },
        { name: '4 x Veg Pulao', count: 4, type: 'Regular' },
        { name: '4 x Veg Crispy', count: 4, type: 'Regular' },
        { name: '4 x Buttermilk', count: 4, type: 'Regular' }
      ]
    },
    {
      id: 'Table-108',
      orderNumber: '#12351',
      time: '11:55 PM',
      duration: '28 mins 45 secs',
      status: 'Process',
      items: [
        { name: '1 x Tandoori Roti', count: 1, type: 'Regular' },
        { name: '4 x Butter Naan', count: 4, type: 'Regular' },
        { name: '1 x Tandoori Roti', count: 1, type: 'Regular' }
      ]
    },
    // Ready Orders
    {
      id: 'Table-108',
      orderNumber: '#12352',
      time: '11:50 PM',
      duration: '32 mins 18 secs',
      status: 'Ready',
      items: [
        { name: '4 x Sautéed Mushrooms', count: 4, type: 'Regular' },
        { name: '2 x Cheesecake', count: 2, type: 'Regular' }
      ]
    },
    {
      id: 'Table-108',
      orderNumber: '#12353',
      time: '11:45 PM',
      duration: '35 mins 22 secs',
      status: 'Ready',
      items: [
        { name: '3 x Butter Roti', count: 3, type: 'Regular' },
        { name: '4 x Paneer Crispy', count: 4, type: 'Regular' },
        { name: '4 x Orange Juice', count: 4, type: 'Regular' }
      ]
    },
    {
      id: 'Table-108',
      orderNumber: '#12354',
      time: '11:40 PM',
      duration: '38 mins 15 secs',
      status: 'Ready',
      items: [
        { name: '1 x Tandoori Roti', count: 1, type: 'Regular' },
        { name: '1 x Butter Naan', count: 1, type: 'Regular' },
        { name: '1 x Veg pulao', count: 1, type: 'Regular' },
        { name: '1 x Chana Masala', count: 1, type: 'Regular' },
        { name: '1 x Garlic Naan', count: 1, type: 'Regular' }
      ]
    }
  ];

  // Ready to Sever
  const readyToServeItems = [
    { name: 'Sautéed Mushrooms', qty: '04' },
    { name: 'Tandoori Roti', qty: '01' },
    { name: 'Butter Naan', qty: '04' },
    { name: 'Garlic Naan', qty: '01' },
    { name: 'Veg pulao', qty: '01' },
    { name: 'Butter Roti', qty: '03' },
    { name: 'Paneer Crispy', qty: '04' },
    { name: 'Chana Masala', qty: '01' },
    { name: 'Orange Juice', qty: '04' },
    { name: 'Caramel Pudding', qty: '04' },
    { name: 'Cheesecake', qty: '02' }
  ];

  //  Tabs Buttons
  const newOrders = orders.filter(order => order.status === 'New');
  const processOrders = orders.filter(order => order.status === 'Process');
  const readyOrders = orders.filter(order => order.status === 'Ready');

  return (
    <div className="min-h-screen bg-[#f7f2eb]">
      <div className="flex flex-col xl:flex-row">
        <div className="flex-1 p-3 sm:p-6">
          <div className="block lg:hidden">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="bg-[#D9CBBF] px-4 py-3.5 rounded-lg">
                  <div className="flex items-center gap-4">
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                    <h2 className="text-lg font-semibold text-gray-800">All Orders</h2>
                  </div>
                </div>
                {orders.map((order) => renderOrderCard(order, order.status))}
              </div>

              <div className="space-y-4">
                <div className="border-2 border-red-400 px-4 py-3 rounded-lg">
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-xl font-bold text-red-500">{newOrders.length}</span>
                    <h2 className="text-xl font-semibold text-red-500">New</h2>
                  </div>
                </div>
                {newOrders.map((order) => renderOrderCard(order, 'New'))}
              </div>

              <div className="space-y-4">
                <div className="border-2 border-yellow-400 px-4 py-3 rounded-lg">
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-xl font-bold text-yellow-500">{processOrders.length}</span>
                    <h2 className="text-xl font-semibold text-yellow-500">Process</h2>
                  </div>
                </div>
                {processOrders.map((order) => renderOrderCard(order, 'Process'))}
              </div>

              <div className="space-y-4">
                <div className="border-2 border-green-400 px-4 py-3 rounded-lg">
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-xl font-bold text-green-500">{readyOrders.length}</span>
                    <h2 className="text-xl font-semibold text-green-500">Ready</h2>
                  </div>
                </div>
                {readyOrders.map((order) => renderOrderCard(order, 'Ready'))}
              </div>
            </div>
          </div>

          <div className="hidden lg:grid lg:grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-6">
            {/* All Orders Column */}
            <div className="space-y-4">
              <div className="bg-[#D9CBBF] px-4 py-3.5 rounded-lg">
                <div className="flex items-center gap-4">
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                  <h2 className="text-base xl:text-lg font-semibold text-gray-800">All Orders</h2>
                </div>
              </div>
              {orders.map((order) => renderOrderCard(order, order.status))}
            </div>

            {/* New Orders Column */}
            <div className="space-y-4">
              <div className="border-2 border-red-400 px-4 py-3 rounded-lg">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-lg xl:text-xl font-bold text-red-500">{newOrders.length}</span>
                  <h2 className="text-lg xl:text-xl font-semibold text-red-500">New</h2>
                </div>
              </div>
              {newOrders.map((order) => renderOrderCard(order, 'New'))}
            </div>

            {/* Process Orders Column */}
            <div className="space-y-4">
              <div className="border-2 border-yellow-400 px-4 py-3 rounded-lg">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-lg xl:text-xl font-bold text-yellow-500">{processOrders.length}</span>
                  <h2 className="text-lg xl:text-xl font-semibold text-yellow-500">Process</h2>
                </div>
              </div>
              {processOrders.map((order) => renderOrderCard(order, 'Process'))}
            </div>

            {/* Ready Orders Column */}
            <div className="space-y-4">
              <div className="border-2 border-green-400 px-4 py-3 rounded-lg">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-lg xl:text-xl font-bold text-green-500">{readyOrders.length}</span>
                  <h2 className="text-lg xl:text-xl font-semibold text-green-500">Ready</h2>
                </div>
              </div>
              {readyOrders.map((order) => renderOrderCard(order, 'Ready'))}
            </div>
          </div>
        </div>

        {/* Ready to Serve */}
        <div className="w-full xl:w-80 mx-3 sm:mx-6 xl:mt-6 xl:mr-12 mb-6 xl:mb-0 bg-white border xl:border-l border-gray-200 rounded-xl overflow-hidden">
          <div className="">
            <div className="bg-[#D9CBBF] flex items-center justify-between p-3 sm:p-4">
              <div>
                <h2 className="sm:text-lg font-bold text-gray-800">Ready to serve</h2>
              </div>
              <span className="text-sm font-bold">Qty</span>
            </div>

            <div className="space-y-3 sm:space-y-4 p-4 sm:p-6">
              {readyToServeItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-1">
                  <span className="text-sm text-gray-800 flex-1 min-w-0 truncate pr-4">{item.name}</span>
                  <span className="text-sm font-semibold text-gray-900">{item.qty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;

if (!window.PancakeOrders) {
    console.error(" PancakeOrders object not found!"); 
  } else {
    const container = document.getElementById('ordersContainer');
  
    function renderOrders() {
      const orders = PancakeOrders.getAllOrders();
      container.innerHTML = ''; 
  
      if (orders.length === 0) {
        container.innerHTML = '<p>Ei tilauksia.</p>';
        return;
      }
  
      orders.forEach(order => {
        const div = document.createElement('div');
        div.className = 'order ' + order.status;
        div.innerHTML = `
          <strong>Nimi:</strong> ${order.customerName}<br>
          <strong>Pannukakku:</strong> ${order.selectedPancake}<br>
          <strong>Täytteet:</strong> ${order.toppings.join(', ') || 'Ei'}<br>
          <strong>Lisukkeet:</strong> ${order.extras.join(', ') || 'Ei'}<br>
          <strong>Toimitus:</strong> ${order.deliveryMethod}<br>
          <strong>Kokonaishinta:</strong> ${order.totalPrice}<br>
          <strong>Status:</strong> ${order.status}<br>
          <div class="controls">
            <button onclick="PancakeOrders.updateOrderStatus(${order.id}, 'ready'); renderOrders();">Ready</button>
            <button onclick="PancakeOrders.updateOrderStatus(${order.id}, 'delivered'); renderOrders();">Delivered</button>
            <button onclick="PancakeOrders.deleteOrder(${order.id}); renderOrders();">Delete</button>
          </div>
        `;
        container.appendChild(div);
      });
    }
  
    // first loading
    renderOrders();
  }
  
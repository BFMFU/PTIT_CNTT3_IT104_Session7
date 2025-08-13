class MenuItem {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    constructor(id, capacity, available = true) {
        this.id = id;
        this.capacity = capacity;
        this.available = available;
    }
}
class Reservation {
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}
class Restaurant {
    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }
    addMenuItem(item) {
        this.menu.push(item);
    }
    addTable(table) {
        this.tables.push(table);
    }
    makeReservation(customerName, tableId) {
        let table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Không tìm thấy bàn có ID ${tableId}`);
            return;
        }
        if (!table.available) {
            console.log(`Bàn ${tableId} đã được đặt`);
            return;
        }
        let reservationId = `${this.reservations.length + 1}`;
        let reservation = new Reservation(reservationId, customerName, tableId);
        this.reservations.push(reservation);
        table.available = false;
    }
    placeOrder(tableId, items) {
        let table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Không tìm thấy bàn có ID ${tableId}`);
            return;
        }
        let orderId = `${this.orders.length + 1}`;
        let order = new Order(orderId, tableId, items);
        this.orders.push(order);
    }
    generateBill(tableId) {
        let table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Không tìm thấy bàn có ID ${tableId}`);
            return;
        }
        let tableOrders = this.orders.filter(o => o.tableId === tableId);
        let total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Tổng tiền bàn ${tableId}: ${total} VND`);
        table.available = true;
        this.reservations = this.reservations.filter(r => r.tableId !== tableId);
        this.orders = this.orders.filter(o => o.tableId !== tableId);
    }
}

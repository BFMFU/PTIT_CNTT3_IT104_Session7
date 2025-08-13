class MenuItem {
    constructor(
        public id: string,
        public name: string,
        public price: number
    ) {}
}

class Table {
    constructor(
        public id: string,
        public capacity: number,
        public available: boolean = true
    ) {}
}

class Reservation {
    constructor(
        public id: string,
        public customerName: string,
        public tableId: string
    ) {}
}

class Order {
    constructor(
        public id: string,
        public tableId: string,
        public items: MenuItem[]
    ) {}

    getTotal(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}

class Restaurant {
    public menu: MenuItem[] = [];
    public tables: Table[] = [];
    public reservations: Reservation[] = [];
    public orders: Order[] = [];

    addMenuItem(item: MenuItem) {
        this.menu.push(item);
    }

    addTable(table: Table) {
        this.tables.push(table);
    }

    makeReservation(customerName: string, tableId: string) {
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

    placeOrder(tableId: string, items: MenuItem[]) {
        let table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Không tìm thấy bàn có ID ${tableId}`);
            return;
        }
        let orderId = `${this.orders.length + 1}`;
        let order = new Order(orderId, tableId, items);
        this.orders.push(order);
    }

    generateBill(tableId: string) {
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

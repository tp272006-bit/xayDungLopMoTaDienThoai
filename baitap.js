class Mobile {
    constructor(name) {
        this.name = name;
        this.battery = 100; //Pin tối đa 100%
        this.isOn = false; // Trạng thái: mặc định tắt
        this.draft = ""; //Tin nhắn đang soạn
        this.inbox = [];  //Hộp thư đến
        this.sent = []  // Tin nhắn đã gửi
    }

    // Bật điện thoại
    turnOn() {
        if (this.battery > 0) {
            this.isOn = true;
            alert(this.name + "đã bật. ")
        } else {
            alert(this.name + "hết pin, hãy sạc!")
        }
    }

    // Tắt Điện Thoại
    turnOff() {
        this.isOn = false;
        alert(this.name + "đã tắt. ")

    }

    // Sạc pin
    charge() {
        this.battery = 100;
        alert(this.name + " đã được sạc đầy pin!")
    }

    // Soạn tin nhắn
    composeMessage() {
        if (!this.isOn) {
            alert(this.name + "đang tắt, không thể soạn tin nhắn! ")
            return;
        }
        this.draft = prompt("Nhập nội dung tin nhắn:")
    }

    // Gửi tin nhắn tới điện thoại khác
    sendMessage(receiver) {
        if (!this.isOn) {
            alert(this.name + " đang tắt, không thể gửi tin!");
            return;
        }
        if (this.draft === "") {
            alert("Bạn chưa soạn tin nhắn!");
            return;
        }
        receiver.receiveMessage(this.name, this.draft);
        this.sent.push(this.draft); // lưu vào tin đã gửi
        alert(this.name + " đã gửi tin nhắn: \"" + this.draft + "\" tới " + receiver.name);
        this.draft = ""; // xóa tin nhắn đang soạn
        this.battery -= 5; // gửi tin tốn pin
    }
    // Nhận tin nhắn
    receiveMessage(senderName, message) {
        if (this.isOn) {
            this.inbox.push(senderName + ":" + message);
        } else {
            alert(this.name + "đang tắt, không nhận được tin nhắn!")
        }
    }
    // Xem hộp thư đến
    showInbox() {
        if (!this.isOn) {
            alert(this.name + "đang tắt, không thể xem hộp thư!");
            return;
        }
        if (this.inbox.length === 0) {
            alert("Hộp thư đến trống.")
        } else {
            alert ("Hộp thư đến của" + this.name + ":\n" + this.inbox("\n"));
        }
    }
    showSent() {
        if (!this.isOn) {
            alert(this.name + "đang tắt, không thể xem tin nhắn đã gửi!");
            return;
        }
        if (this.inbox.length === 0) {
            alert("Chưa có tin nhắn đã gửi. ")
        } else {
            alert("Tin nhắn đã gửi của" + this.name + ":\n" + this.sent.join("\n"));
        }
    }
}
let iphone = new Mobile("iphone");
let samsung = new Mobile("samsung");
// Bật cả hai máy
iphone.turnOn();
samsung.turnOn();
// iphone soạn tin nhắn và gửi cho samsung
iphone.composeMessage()
iphone.sendMessage(samsung);
//Samsung xem hộp thư đến
samsung.showInbox();
//iphone xem tin nhắn đẫ gửi
iphone.showSent();





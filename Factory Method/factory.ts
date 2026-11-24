/**
 * FACTORY METHOD PATTERN
 * ----------------------
 * A creational design pattern where a base class defines an abstract
 * "factory method" for creating objects, and subclasses decide WHICH
 * concrete class to instantiate.
 *
 * Benefit: the client code works with the abstract factory and the
 * abstract product, so it never depends on concrete classes. Adding a new
 * notification type only needs a new product + new factory subclass —
 * existing code stays untouched (Open/Closed Principle).
 */

// ===================== PRODUCT =====================

/**
 * Product interface: the common contract every notification must follow.
 * (Named "AppNotification" to avoid clashing with the browser's built-in
 * `Notification` type.)
 */
interface AppNotification{
    send(message: string): void;
}

// ================= CONCRETE PRODUCTS =================
// Each class is one specific implementation of the product interface.

/** Concrete product: delivers the message via email. */
class EmailNotification implements AppNotification{
    send(message: string): void {
        console.log(`Email Notification: ${message}`);
    }
}

/** Concrete product: delivers the message via SMS. */
class SMSNotification implements AppNotification{
    send(message: string): void {
        console.log(`SMS Notification: ${message}`);
    }
}

/** Concrete product: delivers the message via WhatsApp. */
class WhatsappNotification implements AppNotification{
    send(message: string): void {
        console.log(`Whatsapp Notification: ${message}`);
    }
}

// ===================== CREATOR =====================

/**
 * Creator (abstract factory class).
 * Declares the factory method `createNotification()` that subclasses must
 * implement, and contains shared business logic that uses the product.
 */
abstract class NotificationFactory{
    /** The FACTORY METHOD — subclasses decide which product to return. */
    abstract createNotification(): AppNotification;

    /**
     * Shared logic: the creator doesn't know which concrete notification it
     * gets — it just asks the factory method for one and calls `send()`.
     */
    sent(message: string): void{
        const notification = this.createNotification();
        notification.send(message);
    }
}

// ================= CONCRETE CREATORS =================
// Each subclass overrides the factory method to produce one specific product.

/** Concrete creator: produces EmailNotification objects. */
class EmailNotificationFactory extends NotificationFactory{
    createNotification(): AppNotification {
        return new EmailNotification();
    }
}

/** Concrete creator: produces SMSNotification objects. */
class SMSNotificationFactory extends NotificationFactory{
    createNotification(): AppNotification {
        return new SMSNotification();
    }
}

/** Concrete creator: produces WhatsappNotification objects. */
class WhatsappNotificationFactory extends NotificationFactory{
    createNotification(): AppNotification {
        return new WhatsappNotification();
    }
}

// ===================== CLIENT CODE =====================
// The client picks a factory and calls `sent()`. It never uses `new` on a
// concrete notification class directly — the factory handles creation.

const emailFactory = new EmailNotificationFactory();
emailFactory.sent("This is an email notification");        // -> Email Notification: ...

const smsFactory = new SMSNotificationFactory();
smsFactory.sent("This is an SMS notification");            // -> SMS Notification: ...

const whatsappFactory = new WhatsappNotificationFactory();
whatsappFactory.sent("This is a Whatsapp notification");   // -> Whatsapp Notification: ...

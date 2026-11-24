/**
 * SINGLETON PATTERN
 * -----------------
 * A creational design pattern that guarantees a class has ONLY ONE instance
 * and gives a single global access point to it (`Logger.getInstance()`).
 *
 * Benefit: every part of the app (booking, payment, confirmation...) writes
 * to the SAME logger, so all logs end up in one shared place instead of being
 * scattered across many separate Logger objects.
 *
 * How it's enforced:
 *   1. The constructor is `private` -> nobody outside can call `new Logger()`.
 *   2. The one instance is stored in a `private static` field.
 *   3. A `static getInstance()` method hands out that same instance every time.
 */

// ===================== SINGLETON =====================

class Logger{
    /**
     * The single shared instance.
     * "Eager" initialization: it's created once, as soon as the class loads.
     * `readonly` ensures it can never be replaced with another instance.
     */
    private static readonly instance: Logger = new Logger();

    /** Shared state — every caller pushes into this same array. */
    private logs: string[] = [];

    /** Private constructor: blocks `new Logger()` from outside the class. */
    private constructor(){}

    /** Global access point — always returns the same Logger object. */
    static getInstance(): Logger {
        // "Lazy" alternative: create the instance only on first use.
        // (Would require removing `readonly` and the `= new Logger()` above.)
        // if (!Logger.instance){
        //     Logger.instance = new Logger();
        // }
        return Logger.instance;
    }

    /** Adds a message to the shared log list. */
    log(msg: string): void{
        this.logs.push(msg);
    }

    /** Prints every message logged so far (from all services). */
    showlogs(): void{
        console.log(this.logs);
    }
}

// ===================== CLIENTS =====================
// Different services each call `Logger.getInstance()`. Even though the field
// names differ (booking / payment / final), they all point to the SAME object.

/** Booking service: logs when a booking is created. */
class BookingServices{
    private booking = Logger.getInstance();

    book(): void{
        this.booking.log("Created a new booking");
    }
}

/** Payment service: logs when a payment succeeds. */
class PaymentServices{
    private payment = Logger.getInstance();

    pay(): void{
        this.payment.log("Payment Successfully Completed....");
    }

}

/** Confirmation service: logs when a booking is confirmed. */
class Confirmation{
    private final = Logger.getInstance();

    confirm(): void{
        this.final.log("Booking Confimed!!");
    }
}

// ===================== CLIENT CODE =====================

const b1 = new BookingServices();

const p1 = new PaymentServices();

const c1 = new Confirmation();

// Each service writes to the one shared logger.
b1.book()
p1.pay();
c1.confirm();


// Fetching the logger again returns the SAME instance, so it sees all 3 logs.
const log =  Logger.getInstance();

log.showlogs();   // -> [ 'Created a new booking', 'Payment Successfully Completed....', 'Booking Confimed!!' ]

// Proof it's a singleton: true, both variables reference one object.
// console.log(Logger.getInstance() === log);

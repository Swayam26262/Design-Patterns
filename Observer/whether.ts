/*
 * OBSERVER PATTERN (behavioral)
 * ------------------------------------------------------------------
 * Idea: one object (the SUBJECT) keeps a list of other objects (the
 * OBSERVERS). Whenever the subject's state changes, it automatically
 * tells every observer on that list. The subject never needs to know
 * what the observers actually do; it only knows they have update().
 *
 * Real-world analogy: a YouTube channel (subject) and its subscribers
 * (observers). Upload a video -> every subscriber gets notified.
 *
 * In this file:
 *   Subject  -> WeatherStation      (owns the temperature)
 *   Observer -> TemperatureDisplay, Fan  (react when it changes)
 */

// ===================== Interfaces (the "contracts") =====================

// Anything that can be watched must let observers subscribe, unsubscribe,
// and must be able to notify all of them.
interface Subject {
    registerObserver(o: Observer): void;   // subscribe
    removeObserver(o: Observer): void;     // unsubscribe
    notifyObservers(): void;               // broadcast the change
}

// Anything that wants to watch a Subject only needs one method.
// The subject "pushes" the new value in as the argument.
interface Observer {
    update(temp: number): void;
}

// ========================= Concrete Subject =========================

class WeatherStation implements Subject {
    private observers: Observer[];   // everyone currently subscribed
    private temperature: number;     // the state the observers care about

    constructor() {
        this.observers = [];
        this.temperature = 0;
    }

    // Take an observer off the list so it stops getting updates.
    removeObserver(o: Observer): void {
        let index = this.observers.indexOf(o);
        // indexOf returns -1 if `o` was never registered. splice(-1, 1) would
        // then remove the LAST observer by mistake, so guard against it.
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    // Loop over every subscriber and hand it the latest temperature.
    // This is the heart of the pattern: the station doesn't care whether
    // it's talking to a display, a fan, or something added next year.
    notifyObservers(): void {
        for (let observer of this.observers) {
            observer.update(this.temperature);
        }
    }

    // Add an observer to the list.
    registerObserver(o: Observer): void {
        this.observers.push(o);
    }

    // The only way the state changes. Updating the value and notifying
    // happen together, so observers can never miss a change.
    setTemperature(temp: number): void {
        console.log("Temperature has Changed!!!");
        this.temperature = temp;
        this.notifyObservers();
    }
}

// ========================= Concrete Observers =========================

// Observer #1: a screen that shows the temperature.
class TemperatureDisplay implements Observer {
    // Keeping a reference to the subject lets this observer unsubscribe
    // itself later, e.g. this.subject.removeObserver(this).
    private subject: Subject;

    constructor(weatherStation: Subject) {
        this.subject = weatherStation;
        weatherStation.registerObserver(this);   // subscribe on creation
    }

    // Called by WeatherStation.notifyObservers() on every change.
    // (Tip: print `temperature` here to actually display the new value.)
    update(temperature: number) {
        console.log("Updating the Temperature!!")
    }
}

// Observer #2: a fan that reacts differently to the SAME notification.
// Each observer decides for itself what a change means.
class Fan implements Observer {
    private subject: Subject;

    constructor(weatherStation: Subject) {
        this.subject = weatherStation;
        weatherStation.registerObserver(this);
    }

    // Only acts when it's hot; ignores the update otherwise.
    update(temperature: number): void {
        if (temperature > 25) {
            console.log("Its Hot!!! Im turning ONNNNNN");
        }
    }
}

// ============================== Usage ==============================

let weatherstation = new WeatherStation();

// Creating the observers subscribes them automatically (see constructors).
let tempDisplay = new TemperatureDisplay(weatherstation);
let fan = new Fan(weatherstation);

weatherstation.setTemperature(20);
// Temperature has Changed!!!
// Updating the Temperature!!          <- display reacts; fan stays off (20 <= 25)

weatherstation.setTemperature(26);
// Temperature has Changed!!!
// Updating the Temperature!!
// Its Hot!!! Im turning ONNNNNN       <- now the fan reacts too

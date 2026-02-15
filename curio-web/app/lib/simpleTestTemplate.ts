/**
 * Simple-test template from avr8js (diagram + code) for "Create from template".
 */

export const SIMPLE_TEST_DIAGRAM = {
  version: 1,
  author: "Test",
  editor: "wokwi",
  parts: [
    { type: "wokwi-arduino-uno", id: "uno", top: 183, left: 18.6, attrs: {} },
    { type: "wokwi-buzzer", id: "buzzer", top: 16, left: 124, attrs: { volume: "0.1" } },
    { type: "wokwi-led", id: "led1", top: 10, left: 6, attrs: { color: "red" } },
    { type: "wokwi-pushbutton", id: "btn1", top: 10, left: 46, attrs: { color: "red", key: "1", label: "LED" } },
    { type: "wokwi-pushbutton", id: "btn2", top: 40, left: 46, attrs: { color: "blue", key: "2", label: "C4" } },
    { type: "wokwi-pushbutton", id: "btn3", top: 70, left: 46, attrs: { color: "green", key: "3", label: "D4" } },
    { type: "wokwi-pushbutton", id: "btn4", top: 100, left: 46, attrs: { color: "yellow", key: "4", label: "E4" } },
    { type: "wokwi-pushbutton", id: "btn5", top: 130, left: 46, attrs: { color: "orange", key: "5", label: "G4" } },
  ],
  connections: [
    ["uno:5V", "btn1:1.l", "red", ["v-12", "*", "h0"]],
    ["uno:GND.1", "btn1:2.r", "black", ["v-12", "*", "h0"]],
    ["uno:2", "btn1:1.r", "green", ["v-32", "*", "h0"]],
    ["uno:5V", "btn2:1.l", "red", ["v-12", "*", "h0"]],
    ["uno:GND.1", "btn2:2.r", "black", ["v-12", "*", "h0"]],
    ["uno:3", "btn2:1.r", "green", ["v-32", "*", "h0"]],
    ["uno:5V", "btn3:1.l", "red", ["v-12", "*", "h0"]],
    ["uno:GND.1", "btn3:2.r", "black", ["v-12", "*", "h0"]],
    ["uno:4", "btn3:1.r", "green", ["v-32", "*", "h0"]],
    ["uno:5V", "btn4:1.l", "red", ["v-12", "*", "h0"]],
    ["uno:GND.1", "btn4:2.r", "black", ["v-12", "*", "h0"]],
    ["uno:5", "btn4:1.r", "green", ["v-32", "*", "h0"]],
    ["uno:5V", "btn5:1.l", "red", ["v-12", "*", "h0"]],
    ["uno:GND.1", "btn5:2.r", "black", ["v-12", "*", "h0"]],
    ["uno:6", "btn5:1.r", "green", ["v-32", "*", "h0"]],
    ["uno:GND.1", "buzzer:1", "black", ["v-12", "*", "h0"]],
    ["uno:8", "buzzer:2", "purple", ["v-32", "*", "h0"]],
    ["uno:GND.1", "led1:C", "black", ["v-12", "*", "h0"]],
    ["uno:9", "led1:A", "green", ["v-32", "*", "h0"]],
  ],
} as const;

export const SIMPLE_TEST_CODE = `/**
 * Simple Test Project
 * 
 * Button 1 (pin 2) → LED 1 (pin 9)
 * Button 2 (pin 3) → Buzzer pitch 1 (pin 8)
 * Button 3 (pin 4) → Buzzer pitch 2 (pin 8)
 * Button 4 (pin 5) → Buzzer pitch 3 (pin 8)
 * Button 5 (pin 6) → Buzzer pitch 4 (pin 8)
 */

#define LED_PIN 9
#define BUZZER_PIN 8
#define BUTTON1_PIN 2
#define BUTTON2_PIN 3
#define BUTTON3_PIN 4
#define BUTTON4_PIN 5
#define BUTTON5_PIN 6

// Different pitches for each button
#define PITCH1 262  // C4
#define PITCH2 294  // D4
#define PITCH3 330  // E4
#define PITCH4 392  // G4

void setup() {
  Serial.begin(9600);
  
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);
  
  pinMode(BUZZER_PIN, OUTPUT);
  
  pinMode(BUTTON1_PIN, INPUT_PULLUP);
  pinMode(BUTTON2_PIN, INPUT_PULLUP);
  pinMode(BUTTON3_PIN, INPUT_PULLUP);
  pinMode(BUTTON4_PIN, INPUT_PULLUP);
  pinMode(BUTTON5_PIN, INPUT_PULLUP);
  
  Serial.println("Simple test started!");
}

void loop() {
  if (digitalRead(BUTTON1_PIN) == LOW) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }
  
  if (digitalRead(BUTTON2_PIN) == LOW) {
    tone(BUZZER_PIN, PITCH1);
  } else if (digitalRead(BUTTON3_PIN) == LOW) {
    tone(BUZZER_PIN, PITCH2);
  } else if (digitalRead(BUTTON4_PIN) == LOW) {
    tone(BUZZER_PIN, PITCH3);
  } else if (digitalRead(BUTTON5_PIN) == LOW) {
    tone(BUZZER_PIN, PITCH4);
  } else {
    noTone(BUZZER_PIN);
  }
  
  delay(10);
}
`;

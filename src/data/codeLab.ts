import { CodeLesson } from '../types';

export const CODE_LESSONS: CodeLesson[] = [
  {
    id: 'arduino-ide-setup',
    category: 'Getting Started',
    title: 'Arduino IDE Setup & First Blink',
    summary: 'Verify board selection, COM port communication, and upload your first working sketch.',
    pinConfig: [{ label: 'Built-in LED', pin: 'Pin 13 (LED_BUILTIN)' }],
    code: `// Blink test to verify Arduino Uno USB upload
const int STATUS_LED = LED_BUILTIN; // Pin 13 on Arduino Uno

void setup() {
  pinMode(STATUS_LED, OUTPUT);      // Configure pin as voltage output
  Serial.begin(9600);               // Start Serial Monitor at 9600 baud
  Serial.println("RoboForge board check ready.");
}

void loop() {
  digitalWrite(STATUS_LED, HIGH);   // Turn LED ON (5V)
  Serial.println("LED: ON");
  delay(500);                       // Wait 500 ms

  digitalWrite(STATUS_LED, LOW);    // Turn LED OFF (0V)
  Serial.println("LED: OFF");
  delay(500);
}`,
    explanation: [
      'Select Tools → Board → Arduino Uno and pick your connected USB Port before clicking Upload.',
      'setup() executes once on power-up or reset, setting pin 13 to OUTPUT and starting Serial.',
      'loop() toggles the pin between HIGH (5V) and LOW (0V) every half-second indefinitely.',
    ],
    expectedOutput:
      'The amber "L" LED next to pin 13 blinks steadily once per second, and the Serial Monitor prints LED: ON / LED: OFF every 500 ms.',
  },
  {
    id: 'variables-data-types',
    category: 'Core Syntax',
    title: 'Variables, Constants & Data Types',
    summary: 'Store sensor measurements, pin labels, speeds, and robot states cleanly with the right types.',
    pinConfig: [{ label: 'Serial Output', pin: 'USB (9600 baud)' }],
    code: `const int TRIG_PIN = 9;         // Constant integer: never changes
int motorSpeed = 180;           // Signed integer for PWM (0–255)
float distanceCm = 24.5;        // Decimal number for precise measurements
bool obstacleFound = false;     // True or false logic flag
char robotCommand = 'F';        // Single character from Bluetooth ('F','B','L','R','S')
unsigned long lastCheckMs = 0;  // Positive timer value for millis()

void setup() {
  Serial.begin(9600);
  if (distanceCm < 25.0) {
    obstacleFound = true;
    robotCommand = 'S';
  }
  Serial.print("Command: ");
  Serial.print(robotCommand);
  Serial.print(" | Obstacle: ");
  Serial.println(obstacleFound ? "YES" : "NO");
}

void loop() {
  // Non-blocking timer check every 1000 ms
  if (millis() - lastCheckMs >= 1000) {
    lastCheckMs = millis();
    Serial.print("Active motor speed: ");
    Serial.println(motorSpeed);
  }
}`,
    explanation: [
      'Use const int for hardware pin assignments so you never accidentally overwrite a pin number.',
      'Use unsigned long whenever storing timestamps from millis() so timers stay safe past 32 seconds.',
      'Prefer bool flags (true/false) for clean condition checks inside robot state logic.',
    ],
    expectedOutput:
      'Serial Monitor prints "Command: S | Obstacle: YES", followed by "Active motor speed: 180" once every second.',
  },
  {
    id: 'input-output-pins',
    category: 'Pins & I/O',
    title: 'Digital & Analog Pins (PWM)',
    summary: 'Read buttons with INPUT_PULLUP, sample analog potentiometers, and fade outputs smoothly.',
    pinConfig: [
      { label: 'Push Button', pin: 'D2 → GND (uses INPUT_PULLUP)' },
      { label: 'Potentiometer', pin: 'A0 (0–5V wiper)' },
      { label: 'Indicator LED + 220Ω', pin: 'D6 (PWM ~)' },
    ],
    code: `const int BUTTON_PIN = 2;
const int POT_PIN = A0;
const int LED_PIN = 6; // PWM-capable pin marked with '~'

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP); // Internal resistor pulls HIGH when unpressed
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  bool isPressed = (digitalRead(BUTTON_PIN) == LOW);
  int rawValue = analogRead(POT_PIN);             // Range: 0–1023
  int pwmValue = map(rawValue, 0, 1023, 0, 255);  // Scale to 0–255

  analogWrite(LED_PIN, isPressed ? 255 : pwmValue);

  Serial.print("ADC: ");
  Serial.print(rawValue);
  Serial.print(" -> PWM: ");
  Serial.println(isPressed ? 255 : pwmValue);
  delay(120);
}`,
    explanation: [
      'INPUT_PULLUP engages an internal resistor so a button wired to GND reads HIGH when open and LOW when pressed.',
      'analogRead() returns a 10-bit reading (0–1023); map() rescales it accurately for 8-bit analogWrite() (0–255).',
      'Only pins marked with a tilde (~) on Uno (3, 5, 6, 9, 10, 11) produce hardware PWM output.',
    ],
    expectedOutput:
      'Turning the potentiometer smoothly dims or brightens the LED on D6. Holding the button forces full brightness (255).',
  },
  {
    id: 'ultrasonic-sensor-code',
    category: 'Sensors',
    title: 'Ultrasonic Distance Measurement (HC-SR04)',
    summary: 'Trigger a 10 µs acoustic pulse, measure echo time, and compute distance in centimeters.',
    relatedProjectId: 'obstacle-avoiding',
    relatedProjectLabel: 'Obstacle Avoiding Robot',
    pinConfig: [
      { label: 'HC-SR04 VCC', pin: '5V' },
      { label: 'HC-SR04 GND', pin: 'GND' },
      { label: 'HC-SR04 TRIG', pin: 'D9' },
      { label: 'HC-SR04 ECHO', pin: 'D10' },
    ],
    code: `const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

long readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);          // 10 µs ultrasonic trigger pulse
  digitalWrite(TRIG_PIN, LOW);

  // Timeout after 30,000 µs (~5 meters) so loop never hangs
  long durationUs = pulseIn(ECHO_PIN, HIGH, 30000);
  if (durationUs == 0) return 400; // No echo returned
  return (durationUs * 0.0343) / 2.0;
}

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(9600);
}

void loop() {
  long cm = readDistanceCm();
  Serial.print("Distance: ");
  Serial.print(cm);
  Serial.println(" cm");
  delay(150);
}`,
    explanation: [
      'A crisp 10 µs HIGH pulse on TRIG instructs the HC-SR04 to fire eight 40 kHz sound pulses.',
      'pulseIn(ECHO_PIN, HIGH, 30000) measures round-trip travel time safely with a 30 ms timeout.',
      'Multiplying by 0.0343 cm/µs and dividing by 2 converts echo round-trip duration to one-way distance.',
    ],
    expectedOutput:
      'Serial Monitor prints live distance readings (2–400 cm) matching a hand or flat book held in front of the sensor.',
  },
  {
    id: 'l298n-motor-control',
    category: 'Motors',
    title: 'Dual DC Motor Drive (L298N H-Bridge)',
    summary: 'Control speed and forward, reverse, pivot-left, and pivot-right movements accurately.',
    relatedProjectId: 'line-following',
    relatedProjectLabel: 'Line Following Robot',
    pinConfig: [
      { label: 'L298N ENA (Left Speed)', pin: 'D5 (PWM)' },
      { label: 'L298N IN1 / IN2 (Left Dir)', pin: 'D4 / D3' },
      { label: 'L298N IN3 / IN4 (Right Dir)', pin: 'D7 / D8' },
      { label: 'L298N ENB (Right Speed)', pin: 'D6 (PWM)' },
      { label: 'Motor Power / GND', pin: '7.4–9V Battery + Common GND' },
    ],
    code: `const int ENA = 5, IN1 = 4, IN2 = 3;
const int ENB = 6, IN3 = 7, IN4 = 8;

void setMotors(int leftPwm, int rightPwm) {
  // Left motor direction & speed
  digitalWrite(IN1, leftPwm >= 0 ? HIGH : LOW);
  digitalWrite(IN2, leftPwm >= 0 ? LOW : HIGH);
  analogWrite(ENA, constrain(abs(leftPwm), 0, 255));

  // Right motor direction & speed
  digitalWrite(IN3, rightPwm >= 0 ? HIGH : LOW);
  digitalWrite(IN4, rightPwm >= 0 ? LOW : HIGH);
  analogWrite(ENB, constrain(abs(rightPwm), 0, 255));
}

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  setMotors(180, 180);   // Forward at ~70%
  delay(1500);
  setMotors(-150, 150);  // Pivot Left
  delay(700);
  setMotors(150, -150);  // Pivot Right
  delay(700);
  setMotors(0, 0);       // Stop
  delay(1200);
}`,
    explanation: [
      'Remove the black ENA and ENB jumpers on the L298N before connecting PWM pins D5 and D6.',
      'One signed helper function setMotors(left, right) handles forward (+), reverse (−), and stop (0) cleanly.',
      'Always connect battery negative (−) and Arduino GND together so logic signals match reference.',
    ],
    expectedOutput:
      'Both wheels spin forward 1.5 s, pivot left 0.7 s, pivot right 0.7 s, then stop 1.2 s continuously.',
  },
  {
    id: 'full-obstacle-avoidance',
    category: 'Full Robots',
    title: 'Complete Obstacle Avoiding Robot Sketch',
    summary: 'Exact pin-matched sketch combining HC-SR04, SG90 scanning servo, and L298N motor driver.',
    relatedProjectId: 'obstacle-avoiding',
    relatedProjectLabel: 'Obstacle Avoiding Robot',
    pinConfig: [
      { label: 'HC-SR04 TRIG / ECHO', pin: 'D9 / D10' },
      { label: 'SG90 Servo Signal', pin: 'D11' },
      { label: 'L298N Left (ENA, IN1, IN2)', pin: 'D5, D4, D3' },
      { label: 'L298N Right (ENB, IN3, IN4)', pin: 'D6, D7, D8' },
    ],
    code: `#include <Servo.h>

const int TRIG_PIN = 9;
const int ECHO_PIN = 10;
const int SERVO_PIN = 11;
const int ENA = 5, IN1 = 4, IN2 = 3;
const int ENB = 6, IN3 = 7, IN4 = 8;

const int STOP_DIST_CM = 24;
const int CRUISE_PWM = 175;
Servo scanner;

long getDistanceCm() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long dur = pulseIn(ECHO_PIN, HIGH, 28000);
  return dur == 0 ? 300 : (long)((dur * 0.0343) / 2.0);
}

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0 ? HIGH : LOW);
  digitalWrite(IN2, l >= 0 ? LOW : HIGH);
  analogWrite(ENA, constrain(abs(l), 0, 255));
  digitalWrite(IN3, r >= 0 ? HIGH : LOW);
  digitalWrite(IN4, r >= 0 ? LOW : HIGH);
  analogWrite(ENB, constrain(abs(r), 0, 255));
}

void setup() {
  pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  scanner.attach(SERVO_PIN);
  scanner.write(90); // Center straight ahead
  delay(400);
}

void loop() {
  long front = getDistanceCm();
  if (front > STOP_DIST_CM) {
    drive(CRUISE_PWM, CRUISE_PWM);
  } else {
    drive(0, 0);
    delay(150);

    scanner.write(150); delay(350);
    long leftDist = getDistanceCm();

    scanner.write(30); delay(420);
    long rightDist = getDistanceCm();

    scanner.write(90); delay(250);

    drive(-150, -150); delay(280);
    if (leftDist >= rightDist) {
      drive(-165, 165); delay(420); // Turn Left
    } else {
      drive(165, -165); delay(420); // Turn Right
    }
  }
  delay(60);
}`,
    explanation: [
      'Matches the exact Build Lab wiring diagram: TRIG=D9, ECHO=D10, Servo=D11, L298N Left=5/4/3, Right=6/7/8.',
      'Stops before obstacles closer than 24 cm, scans left (150°) and right (30°), then backs up slightly before pivoting.',
      'Note: If a wheel turns backward during cruise, swap that motor’s two wires at the L298N screw terminal.',
    ],
    expectedOutput:
      'The robot drives forward smoothly until an obstacle enters 24 cm, pauses, sweeps its ultrasonic head, and turns toward the wider clear side.',
  },
];

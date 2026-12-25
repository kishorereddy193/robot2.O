import { BuildStep, ProjectItem } from '../types';
import { ASSETS } from './assets';

function makeSteps(cfg: {
  title: string;
  principle: string;
  bom: string[];
  roles: string[];
  assembly: string[];
  wiring: string[];
  codeTips: string[];
  uploadTests: string[];
  troubleshoot: { issue: string; cause: string; fix: string }[];
  demo: string[];
}): BuildStep[] {
  return [
    {
      stepNumber: 1,
      title: 'Understand the robot & working principle',
      objective: `Grasp the Sense → Think → Act cycle behind your ${cfg.title}.`,
      instructions: [cfg.principle, 'Trace what sensor input triggers each motor or actuator output before touching tools.', 'Confirm battery voltage matches both your controller and motor driver.'],
      tip: 'Sketch the signal flow on paper in 3 boxes: Sensor → Controller → Actuator.',
    },
    {
      stepNumber: 2,
      title: 'Complete components list',
      objective: 'Lay out and inspect every required part on a clean mat.',
      instructions: cfg.bom,
      tip: 'Test batteries with a multimeter first—fresh power prevents most starter bugs.',
      bomMode: true,
    },
    {
      stepNumber: 3,
      title: 'Understand every component’s function',
      objective: 'Verify why each module exists in the final circuit.',
      instructions: cfg.roles,
      tip: 'Check pin labels printed on the PCB silkscreen closely (VCC, GND, TRIG, ECHO, IN1–IN4).',
    },
    {
      stepNumber: 4,
      title: 'Assemble the mechanical body',
      objective: 'Mount motors, wheels, caster, standoffs, and sensors firmly.',
      instructions: cfg.assembly,
      tip: 'Hand-tighten acrylic screws gently—over-tightening can crack laser-cut brackets.',
    },
    {
      stepNumber: 5,
      title: 'Connect electronic components',
      objective: 'Route neatly color-coded jumper wires with power switched OFF.',
      instructions: cfg.wiring,
      tip: 'Red for positive (+), Black for GND. Always tie Arduino GND to Motor Driver GND.',
    },
    {
      stepNumber: 6,
      title: 'Wiring & circuit diagram',
      objective: 'Cross-check every single connection against the schematic pin map.',
      instructions: ['Verify VCC and GND never touch before flipping the main switch.', 'Confirm PWM jumpers (ENA/ENB) are removed when connecting Arduino speed pins.', 'Check that sensor orientation faces cleanly forward with unobstructed view.'],
      tip: 'Hold the robot wheels off the desk during your first power-on check!',
      wiringMode: true,
    },
    {
      stepNumber: 7,
      title: 'Write & understand the Arduino program',
      objective: 'Load the pin-matched sketch and review every control constant.',
      instructions: cfg.codeTips,
      tip: 'Keep Arduino IDE Board and Port settings double-checked before clicking Upload.',
      codeMode: true,
    },
    {
      stepNumber: 8,
      title: 'Upload program & test the robot',
      objective: 'Validate sensors in Serial Monitor first, then test wheels safely.',
      instructions: cfg.uploadTests,
      tip: 'Prop the chassis on a small box so spinning wheels stay safely airborne during calibration.',
      testChecklist: [
        'Board uploads without compiler or COM port errors',
        'Sensor readings update accurately inside Serial Monitor (9600 baud)',
        'Both wheels spin forward in the exact same direction',
        'Emergency power switch cuts motor power immediately',
      ],
    },
    {
      stepNumber: 9,
      title: 'Troubleshoot common problems',
      objective: 'Resolve wiring, polarity, power, and sensor calibration faults quickly.',
      instructions: ['Check one subsystem at a time: Power → Sensors → Motor Driver → Firmware.'],
      tip: 'Never guess—print raw sensor values to Serial Monitor to see exactly what the controller sees.',
      troubleshootItems: cfg.troubleshoot,
    },
    {
      stepNumber: 10,
      title: 'Final robot & working demonstration',
      objective: 'Run a full demonstration pass and mark your project complete!',
      instructions: cfg.demo,
      tip: 'Zip-tie loose wires neatly and record a short clip or notes for your engineering portfolio.',
    },
  ];
}

export const PROJECTS: ProjectItem[] = [
  // BEGINNER (3)
  {
    id: 'obstacle-avoiding',
    title: 'Obstacle Avoiding Robot',
    level: 'Beginner',
    estimatedTime: '2.5 hrs',
    image: ASSETS.obstacleRobot,
    diagramKey: 'obstacle',
    shortDescription: 'Autonomous 2WD rover using an ultrasonic sonar head on a micro servo to steer around walls.',
    workingPrinciple: 'Continuously pings distance ahead via HC-SR04. When an obstacle sits closer than 24 cm, the robot halts, sweeps left (150°) and right (30°) using an SG90 servo, backs up slightly, and pivots toward the clearer side.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno R3', qty: '1', role: 'Central microcontroller brain' },
      { componentId: 'ultrasonic-sensor', name: 'HC-SR04 Ultrasonic Sensor', qty: '1', role: 'Measures front obstacle distance (2–400 cm)' },
      { componentId: 'servo-motor', name: 'SG90 Micro Servo', qty: '1', role: 'Pans the ultrasonic sensor left and right' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Drives left/right geared DC motors bidirectionally' },
      { componentId: 'dc-motor', name: 'BO Geared DC Motors + Wheels', qty: '2', role: 'Differential propulsion' },
      { componentId: 'batteries', name: '7.4V Li-ion Pack + Switch', qty: '1', role: 'Powers motors cleanly' },
      { componentId: 'robot-chassis', name: '2WD Acrylic Chassis + Caster', qty: '1', role: 'Structural mounting deck' },
      { componentId: 'jumper-wires', name: 'DuPont Jumper Wires', qty: '1 set', role: 'Signal & power connections' },
    ],
    pinMap: [
      { component: 'HC-SR04', componentPin: 'TRIG', controllerPin: 'D9', wireColor: '#0EA5E9' },
      { component: 'HC-SR04', componentPin: 'ECHO', controllerPin: 'D10', wireColor: '#10B981' },
      { component: 'SG90 Servo', componentPin: 'Signal (Orange)', controllerPin: 'D11', wireColor: '#F97316' },
      { component: 'L298N Left', componentPin: 'ENA / IN1 / IN2', controllerPin: 'D5 / D4 / D3', wireColor: '#7C3AED' },
      { component: 'L298N Right', componentPin: 'ENB / IN3 / IN4', controllerPin: 'D6 / D7 / D8', wireColor: '#EC4899' },
      { component: 'Battery Pack', componentPin: 'GND (−)', controllerPin: 'L298N GND & Uno GND', wireColor: '#1E293B' },
    ],
    arduinoCode: `#include <Servo.h>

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
  scanner.write(90);
  delay(400);
}

void loop() {
  long front = getDistanceCm();
  if (front > STOP_DIST_CM) {
    drive(CRUISE_PWM, CRUISE_PWM);
  } else {
    drive(0, 0); delay(150);
    scanner.write(150); delay(350);
    long leftDist = getDistanceCm();
    scanner.write(30); delay(420);
    long rightDist = getDistanceCm();
    scanner.write(90); delay(250);
    drive(-150, -150); delay(280);
    if (leftDist >= rightDist) drive(-165, 165);
    else drive(165, -165);
    delay(420);
  }
  delay(60);
}`,
    codeSummary: 'Pin-matched autonomous loop using pulseIn timeout and directional servo scanning.',
    expectedBehavior: 'Cruises forward smoothly, stops cleanly at ~24 cm from a wall, sweeps left and right, reverses briefly, and turns into the open path.',
    steps: makeSteps({
      title: 'Obstacle Avoiding Robot',
      principle: 'The HC-SR04 emits 40 kHz sound pulses and times their echo. Comparing left vs right clearances after stopping keeps the rover moving freely indoors.',
      bom: ['1× Arduino Uno R3 + USB cable', '1× HC-SR04 ultrasonic sensor + mount bracket', '1× SG90 micro servo motor', '1× L298N dual H-bridge driver', '2× BO geared DC motors + 65 mm wheels + front caster', '1× 7.4V Li-ion pack (or 6× AA) with rocker switch', '1× 2WD chassis deck + standoffs + jumper wires'],
      roles: ['Uno processes echo timing and commands PWM speeds.', 'L298N handles high motor current safely.', 'SG90 pans HC-SR04 across 30°–150°.', 'Common GND keeps logic references synchronized.'],
      assembly: ['Peel chassis film and fasten both BO motors with rubber wheels facing straight.', 'Attach front swivel caster using brass standoffs so the deck rides level.', 'Mount the L298N at the rear and Arduino Uno near center on standoffs.', 'Bolt the SG90 servo centered on the front bumper and snap HC-SR04 facing straight ahead at 90°.'],
      wiring: ['Wire L298N ENA→D5, IN1→D4, IN2→D3, ENB→D6, IN3→D7, IN4→D8 (remove ENA/ENB jumpers!).', 'Wire left motor to OUT1/OUT2 and right motor to OUT3/OUT4.', 'Wire HC-SR04 VCC→5V, GND→GND, TRIG→D9, ECHO→D10.', 'Wire SG90 brown→GND, red→5V rail, orange→D11.', 'Connect battery pack through main switch to L298N 12V & GND, and bridge L298N GND to Uno GND.'],
      codeTips: ['Verify TRIG=9, ECHO=10, SERVO=11 match your physical jumpers.', 'Adjust STOP_DIST_CM (default 24) larger for glossy fast floors.', 'If one wheel drifts slightly faster, reduce its PWM offset slightly.'],
      uploadTests: ['Upload sketch via USB with battery switch OFF.', 'Place robot on a raised box so wheels spin freely.', 'Switch battery ON and hold a book within 20 cm of the sensor.', 'Confirm servo sweeps left (150°), right (30°), returns center (90°), then turns opposite.'],
      troubleshoot: [
        { issue: 'One wheel spins backward during cruise', cause: 'Motor leads inverted at terminal', fix: 'Swap that motor’s two wires at OUT1/OUT2 or OUT3/OUT4.' },
        { issue: 'Robot resets when turning', cause: 'Weak battery or missing external motor rail', fix: 'Recharge 7.4V Li-ion pack (avoid rectangular 9V PP3 cells).' },
        { issue: 'Always turns right regardless of wall', cause: 'TRIG/ECHO swapped or servo mounted off-center', fix: 'Verify D9/D10 wiring and align horn mechanically at 90°.' },
      ],
      demo: ['Set two cardboard boxes in an L-shape hallway.', 'Release the robot straight toward the first wall.', 'Verify clean stop, left/right scan sweep, reverse clear, and autonomous continuation.'],
    }),
  },
  {
    id: 'line-following',
    title: 'Line Following Robot',
    level: 'Beginner',
    estimatedTime: '2 hrs',
    image: ASSETS.lineFollower,
    diagramKey: 'line',
    shortDescription: 'Fast dual-IR robot tracking curved black electrical tape tracks autonomously.',
    workingPrinciple: 'Two front infrared reflectance sensors straddle a black tape track. White surface reflects IR (LOW), black absorbs IR (HIGH). Differential steering pulls the chassis cleanly back onto the line.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno / Nano', qty: '1', role: 'Reads IR pair and steers wheels' },
      { componentId: 'ir-sensor', name: 'IR Line Sensor Module', qty: '2', role: 'Detects black line vs white surface' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Drives left/right wheels via PWM' },
      { componentId: 'dc-motor', name: 'BO Motors + Wheels', qty: '2', role: 'Chassis propulsion' },
      { componentId: 'batteries', name: '7.4V Li-ion Battery', qty: '1', role: 'Stable drive power' },
      { componentId: 'robot-chassis', name: '2WD Chassis + Caster', qty: '1', role: 'Lightweight track frame' },
    ],
    pinMap: [
      { component: 'Left IR', componentPin: 'OUT', controllerPin: 'D2', wireColor: '#F97316' },
      { component: 'Right IR', componentPin: 'OUT', controllerPin: 'D12', wireColor: '#EC4899' },
      { component: 'L298N Left', componentPin: 'ENA / IN1 / IN2', controllerPin: 'D5 / D4 / D3', wireColor: '#7C3AED' },
      { component: 'L298N Right', componentPin: 'ENB / IN3 / IN4', controllerPin: 'D6 / D7 / D8', wireColor: '#0EA5E9' },
    ],
    arduinoCode: `const int IR_LEFT = 2;
const int IR_RIGHT = 12;
const int ENA = 5, IN1 = 4, IN2 = 3;
const int ENB = 6, IN3 = 7, IN4 = 8;
const int BASE_PWM = 145;
const int TURN_PWM = 165;

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0 ? HIGH : LOW); digitalWrite(IN2, l >= 0 ? LOW : HIGH);
  analogWrite(ENA, constrain(abs(l), 0, 255));
  digitalWrite(IN3, r >= 0 ? HIGH : LOW); digitalWrite(IN4, r >= 0 ? LOW : HIGH);
  analogWrite(ENB, constrain(abs(r), 0, 255));
}

void setup() {
  pinMode(IR_LEFT, INPUT); pinMode(IR_RIGHT, INPUT);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  bool leftBlack = digitalRead(IR_LEFT) == HIGH;
  bool rightBlack = digitalRead(IR_RIGHT) == HIGH;

  if (!leftBlack && !rightBlack) drive(BASE_PWM, BASE_PWM);      // Centered
  else if (leftBlack && !rightBlack) drive(-TURN_PWM, TURN_PWM); // Drift right -> steer left
  else if (!leftBlack && rightBlack) drive(TURN_PWM, -TURN_PWM); // Drift left -> steer right
  else drive(0, 0);                                              // Stop marker bar
}`,
    codeSummary: 'Direct 4-state logic controller reading dual IR modules on D2 and D12.',
    expectedBehavior: 'Tracks a 2 cm matte black tape oval smoothly and halts cleanly on a horizontal black cross-bar.',
    steps: makeSteps({
      title: 'Line Following Robot',
      principle: 'Two IR sensors sit on either side of the black tape. When the left sensor touches black, the bot pivots left; when the right touches black, it pivots right.',
      bom: ['1× Arduino Uno or Nano', '2× IR reflectance modules (LM393)', '1× L298N driver', '2× BO motors + wheels + caster', '1× 7.4V battery pack + switch', 'Matte black electrical tape (20 mm wide)'],
      roles: ['IR pair reads floor reflectivity continuously.', 'Arduino computes instant steering response.', 'L298N pivots left/right wheels rapidly.'],
      assembly: ['Mount both IR sensors facing downward ~7 mm off the floor under the front bumper.', 'Space sensors slightly wider than your black tape (~28 mm apart).', 'Center the battery low between drive wheels for crisp corner grip.'],
      wiring: ['Left IR OUT→D2, Right IR OUT→D12, both VCC→5V & GND→GND.', 'L298N pins to D5/4/3 (left) and D6/7/8 (right).', 'Tie common GND between battery, L298N, and Arduino.'],
      codeTips: ['If your IR modules output LOW on black instead of HIGH, flip == HIGH to == LOW.', 'Keep BASE_PWM modest (130–160) so the bot does not overshoot tight curves.'],
      uploadTests: ['Tune each IR blue potentiometer until its indicator LED turns OFF over black tape and ON over white board.', 'Upload code and test forward/left/right responses by sliding black paper beneath each sensor.'],
      troubleshoot: [
        { issue: 'Follows white edge instead of black', cause: 'Inverted comparator polarity', fix: 'Invert logic check from == HIGH to == LOW.' },
        { issue: 'Oscillates wildly off curves', cause: 'Speed too high or sensors too close', fix: 'Lower BASE_PWM by 25 and widen sensor gap slightly.' },
      ],
      demo: ['Place the robot centered over a white-board oval track with 2 cm black tape.', 'Verify smooth tracking through both left and right curves.'],
    }),
  },
  {
    id: 'simple-bluetooth-robot',
    title: 'Simple Bluetooth Robot',
    level: 'Beginner',
    estimatedTime: '2 hrs',
    diagramKey: 'bluetooth',
    shortDescription: 'Wireless starter rover controlled from any smartphone using an HC-05 module.',
    workingPrinciple: 'A phone Bluetooth Serial app transmits single ASCII characters (F, B, L, R, S). SoftwareSerial receives bytes on pins 10/11 and drives L298N directions immediately.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno R3', qty: '1', role: 'Command parser' },
      { name: 'HC-05 Bluetooth Module', qty: '1', role: '2.4 GHz wireless serial bridge' },
      { componentId: 'resistors', name: '1kΩ & 2kΩ Resistors', qty: '1 pair', role: 'Protects HC-05 RX from 5V TX' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Dual motor control' },
      { componentId: 'dc-motor', name: '2WD Motors + Chassis', qty: '1 kit', role: 'Drivetrain' },
    ],
    pinMap: [
      { component: 'HC-05 TX', componentPin: 'TX', controllerPin: 'D10 (SoftRX)', wireColor: '#0EA5E9' },
      { component: 'HC-05 RX', componentPin: 'RX (3.3V)', controllerPin: 'D11 via 1k/2k divider', wireColor: '#10B981' },
      { component: 'L298N', componentPin: 'ENA/IN1/IN2/ENB/IN3/IN4', controllerPin: 'D5/4/3/6/7/8', wireColor: '#7C3AED' },
    ],
    arduinoCode: `#include <SoftwareSerial.h>
SoftwareSerial bt(10, 11); // RX=10, TX=11

const int ENA = 5, IN1 = 4, IN2 = 3;
const int ENB = 6, IN3 = 7, IN4 = 8;
const int DRIVE_PWM = 190;

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0 ? HIGH : LOW); digitalWrite(IN2, l >= 0 ? LOW : HIGH);
  analogWrite(ENA, constrain(abs(l), 0, 255));
  digitalWrite(IN3, r >= 0 ? HIGH : LOW); digitalWrite(IN4, r >= 0 ? LOW : HIGH);
  analogWrite(ENB, constrain(abs(r), 0, 255));
}

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  bt.begin(9600);
}

void loop() {
  if (bt.available()) {
    char cmd = bt.read();
    if (cmd == 'F') drive(DRIVE_PWM, DRIVE_PWM);
    else if (cmd == 'B') drive(-DRIVE_PWM, -DRIVE_PWM);
    else if (cmd == 'L') drive(-170, 170);
    else if (cmd == 'R') drive(170, -170);
    else if (cmd == 'S') drive(0, 0);
  }
}`,
    codeSummary: 'Uses SoftwareSerial on D10/D11 so USB uploads never conflict with Bluetooth.',
    expectedBehavior: 'Pairs with smartphone (default PIN 1234) and responds instantly to F/B/L/R/S commands.',
    steps: makeSteps({
      title: 'Simple Bluetooth Robot',
      principle: 'SoftwareSerial decodes wireless characters over 9600 bps and maps each letter straight to motor actions.',
      bom: ['1× Arduino Uno', '1× HC-05 Bluetooth module', '1× 1kΩ + 1× 2kΩ resistors', '1× L298N + 2WD chassis + 7.4V pack'],
      roles: ['HC-05 receives phone button taps.', 'Voltage divider steps 5V TX safely down to 3.3V.', 'L298N drives the wheels.'],
      assembly: ['Secure HC-05 away from metal brackets for clear RF signal.', 'Mount Uno, L298N, and battery firmly onto chassis deck.'],
      wiring: ['HC-05 VCC→5V, GND→GND, TX→D10.', 'Arduino D11 → 1kΩ → junction → HC-05 RX; 2kΩ from junction → GND.', 'L298N control pins to D5/4/3 and D6/7/8.'],
      codeTips: ['Verify default HC-05 baud rate is 9600.', 'Add a Serial.println(cmd) during bench testing to see received letters.'],
      uploadTests: ['Upload sketch while HC-05 is disconnected or on pins 10/11.', 'Pair phone with HC-05 (PIN 1234 or 0000).', 'Send F, B, L, R, S using a Bluetooth Serial terminal app.'],
      troubleshoot: [
        { issue: 'Connected on phone but wheels ignore commands', cause: 'TX/RX not crossed or wrong baud', fix: 'Confirm HC-05 TX goes to D10 (RX) and baud is 9600.' },
        { issue: 'LED blinks fast continuously', cause: 'Not paired yet', fix: 'Open phone Bluetooth settings and pair HC-05 first.' },
      ],
      demo: ['Drive a clean figure-eight on the floor using smartphone directional keys.', 'Demonstrate instant stop (S) command responsiveness.'],
    }),
  },

  // INTERMEDIATE (3)
  {
    id: 'bluetooth-controlled-pro',
    title: 'Bluetooth Controlled Robot (Speed & Failsafe)',
    level: 'Intermediate',
    estimatedTime: '3 hrs',
    diagramKey: 'bluetooth-pro',
    shortDescription: 'Upgraded Bluetooth rover with live PWM speed gears, buzzer horn, headlights, and disconnect failsafe.',
    workingPrinciple: 'Adds command watchdog timing (>1200 ms silence halts motors), speed levels 1–9, and auxiliary LED headlight/horn pins.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno R3', qty: '1', role: 'Runs watchdog & PWM mixer' },
      { name: 'HC-05 Module', qty: '1', role: 'Wireless UART receiver' },
      { componentId: 'leds', name: 'White LEDs + 220Ω', qty: '2', role: 'Switchable headlights (A0)' },
      { componentId: 'l298n', name: 'L298N Driver', qty: '1', role: 'High-current drive' },
      { componentId: 'batteries', name: '7.4V Li-ion Pack', qty: '1', role: 'Sustained speed control' },
    ],
    pinMap: [
      { component: 'HC-05 TX/RX', componentPin: 'TX / RX', controllerPin: 'D10 / D11 (divider)', wireColor: '#0EA5E9' },
      { component: 'Headlights', componentPin: 'LED + 220Ω', controllerPin: 'A0', wireColor: '#F59E0B' },
      { component: 'L298N', componentPin: 'ENA/IN1/IN2/ENB/IN3/IN4', controllerPin: 'D5/4/3/6/7/8', wireColor: '#7C3AED' },
    ],
    arduinoCode: `#include <SoftwareSerial.h>
SoftwareSerial bt(10, 11);
const int ENA = 5, IN1 = 4, IN2 = 3, ENB = 6, IN3 = 7, IN4 = 8;
const int LIGHT_PIN = A0;
int speedPwm = 190;
unsigned long lastCmdMs = 0;

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0 ? HIGH : LOW); digitalWrite(IN2, l >= 0 ? LOW : HIGH);
  analogWrite(ENA, constrain(abs(l), 0, 255));
  digitalWrite(IN3, r >= 0 ? HIGH : LOW); digitalWrite(IN4, r >= 0 ? LOW : HIGH);
  analogWrite(ENB, constrain(abs(r), 0, 255));
}

void setup() {
  pinMode(LIGHT_PIN, OUTPUT);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  bt.begin(9600);
}

void loop() {
  if (bt.available()) {
    char c = bt.read();
    lastCmdMs = millis();
    if (c >= '1' && c <= '9') speedPwm = map(c - '0', 1, 9, 110, 255);
    else if (c == 'F') drive(speedPwm, speedPwm);
    else if (c == 'B') drive(-speedPwm, -speedPwm);
    else if (c == 'L') drive(-speedPwm, speedPwm);
    else if (c == 'R') drive(speedPwm, -speedPwm);
    else if (c == 'W') digitalWrite(LIGHT_PIN, HIGH);
    else if (c == 'w') digitalWrite(LIGHT_PIN, LOW);
    else if (c == 'S') drive(0, 0);
  }
  if (millis() - lastCmdMs > 1200) drive(0, 0); // Disconnect failsafe
}`,
    codeSummary: 'Includes non-blocking failsafe timeout and live speed mapping (1–9).',
    expectedBehavior: 'Shifts smoothly across 9 speed levels, toggles headlights with W/w, and auto-stops within 1.2 s if Bluetooth drops.',
    steps: makeSteps({
      title: 'Bluetooth Controlled Robot (Speed & Failsafe)',
      principle: 'Combines live serial speed gears with a millis()-based dead-man failsafe switch.',
      bom: ['1× Arduino Uno', '1× HC-05 + 1k/2k divider', '1× L298N + 2WD kit', '2× white LEDs + 220Ω resistors'],
      roles: ['Watchdog stops runaway cars if link disconnects.', 'Headlights indicate active power visually.'],
      assembly: ['Mount front LEDs into chassis slots securely.', 'Route headlight leads neatly away from wheel axles.'],
      wiring: ['Wire HC-05, L298N identically to Simple Bluetooth bot.', 'Wire LEDs in parallel (each with own 220Ω resistor) to A0 and GND.'],
      codeTips: ['Hold-to-drive mobile apps resend F repeatedly—if using tap-once apps, raise timeout to 5000 ms or remove.'],
      uploadTests: ['Send digits 1 vs 9 and check audible wheel RPM shift.', 'Walk out of Bluetooth range briefly to verify automatic stop.'],
      troubleshoot: [
        { issue: 'Car stops after 1.2 s when tapping button once', cause: 'Watchdog expects continuous packets', fix: 'Use hold-to-drive mode in app or adjust timeout.' },
      ],
      demo: ['Toggle headlights ON, accelerate from gear 3 to 9, park cleanly with S.'],
    }),
  },
  {
    id: 'robotic-arm',
    title: '4-DOF Robotic Arm',
    level: 'Intermediate',
    estimatedTime: '4 hrs',
    image: ASSETS.roboticArm,
    diagramKey: 'arm',
    shortDescription: 'Desktop articulated manipulator arm with base, shoulder, elbow, and gripper pick-and-place sequencing.',
    workingPrinciple: 'Four SG90/MG90S servos receive smoothed 1° incremental angle updates from an external 5V rail, preventing sudden jerks and mechanical gear stripping.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno R3', qty: '1', role: 'Smooth motion interpolator' },
      { componentId: 'servo-motor', name: 'SG90 / MG90S Servos', qty: '4', role: 'Base, Shoulder, Elbow, Gripper' },
      { componentId: 'voltage-regulators', name: '5V 3A Buck Regulator', qty: '1', role: 'Dedicated servo power rail' },
      { componentId: 'power-adapters', name: '9V–12V 2A Supply', qty: '1', role: 'Steady bench power' },
    ],
    pinMap: [
      { component: 'Base Servo', componentPin: 'Signal', controllerPin: 'D3', wireColor: '#7C3AED' },
      { component: 'Shoulder Servo', componentPin: 'Signal', controllerPin: 'D5', wireColor: '#0EA5E9' },
      { component: 'Elbow Servo', componentPin: 'Signal', controllerPin: 'D6', wireColor: '#10B981' },
      { component: 'Gripper Servo', componentPin: 'Signal', controllerPin: 'D9', wireColor: '#F97316' },
      { component: 'External 5V Rail', componentPin: 'GND', controllerPin: 'Arduino GND', wireColor: '#1E293B' },
    ],
    arduinoCode: `#include <Servo.h>
Servo baseS, shoulderS, elbowS, gripS;
int cur[4] = {90, 90, 90, 40};

void moveSmooth(Servo &s, int idx, int target, int stepMs = 15) {
  target = constrain(target, 20, 160);
  int step = target > cur[idx] ? 1 : -1;
  while (cur[idx] != target) {
    cur[idx] += step;
    s.write(cur[idx]);
    delay(stepMs);
  }
}

void setup() {
  baseS.attach(3); shoulderS.attach(5);
  elbowS.attach(6); gripS.attach(9);
  baseS.write(90); shoulderS.write(90);
  elbowS.write(90); gripS.write(40);
  delay(800);
}

void loop() {
  moveSmooth(baseS, 0, 45);
  moveSmooth(shoulderS, 1, 120);
  moveSmooth(elbowS, 2, 115);
  moveSmooth(gripS, 3, 95);   // Close gripper
  delay(400);
  moveSmooth(shoulderS, 1, 75);
  moveSmooth(baseS, 0, 135);
  moveSmooth(shoulderS, 1, 115);
  moveSmooth(gripS, 3, 35);   // Release cube
  delay(800);
}`,
    codeSummary: 'Uses software angle constraints (20–160°) and 1° smooth stepping across all 4 axes.',
    expectedBehavior: 'Smoothly sweeps between source and target zones, picking and releasing a small foam cube without frame jitter.',
    steps: makeSteps({
      title: '4-DOF Robotic Arm',
      principle: 'Software ramping protects plastic/metal gears and eliminates current spikes by stepping 1° every 15 ms.',
      bom: ['1× Arduino Uno', '4× SG90 or MG90S servos', '1× 4-DOF acrylic/aluminum arm kit', '1× external 5V 3A regulator + wall supply'],
      roles: ['Base pans left/right.', 'Shoulder & elbow set reach.', 'Gripper clamps light payloads.', 'External 5V rail keeps Uno from resetting.'],
      assembly: ['Set all 4 servos to 90° electronically BEFORE screwing on horns.', 'Tighten pivots just enough to avoid wobble without binding.'],
      wiring: ['Feed all 4 red servo wires from external 5V 3A rail (NOT Uno 5V pin).', 'Tie external supply GND to Uno GND.', 'Signal wires: Base→D3, Shoulder→D5, Elbow→D6, Gripper→D9.'],
      codeTips: ['Measure safe min/max angles for your arm links so gripper never hits the base plate.'],
      uploadTests: ['Run home position first (90°/90°/90°/40°).', 'Step through pick-and-place slowly and watch for warm stalled servos.'],
      troubleshoot: [
        { issue: 'Servos twitch violently', cause: 'Powered from weak Uno USB 5V pin', fix: 'Use dedicated 5V 3A supply with common GND.' },
        { issue: 'Arm hums loudly at one end', cause: 'Joint binding past mechanical stop', fix: 'Narrow constrain() limits immediately.' },
      ],
      demo: ['Place a lightweight orange foam cube at pickup mark and watch 3 consecutive clean transfers.'],
    }),
  },
  {
    id: 'smart-dustbin',
    title: 'Smart Dustbin Robot',
    level: 'Intermediate',
    estimatedTime: '1.5 hrs',
    diagramKey: 'dustbin',
    shortDescription: 'Touchless automatic waste bin opening its hinged lid when a hand approaches.',
    workingPrinciple: 'HC-SR04 scans overhead approach distance. When distance < 22 cm, an SG90 servo lifts the lid smoothly to 100°, holds 3 seconds, and closes.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno / Nano', qty: '1', role: 'Reads sensor & commands lid servo' },
      { componentId: 'ultrasonic-sensor', name: 'HC-SR04 Sensor', qty: '1', role: 'Detects approaching hand' },
      { componentId: 'servo-motor', name: 'SG90 Servo', qty: '1', role: 'Lifts lightweight bin lid' },
      { componentId: 'batteries', name: '5V Power Bank / Pack', qty: '1', role: 'Portable lid operation' },
    ],
    pinMap: [
      { component: 'HC-SR04', componentPin: 'TRIG / ECHO', controllerPin: 'D9 / D10', wireColor: '#0EA5E9' },
      { component: 'SG90 Servo', componentPin: 'Signal', controllerPin: 'D11', wireColor: '#F97316' },
    ],
    arduinoCode: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 11;
Servo lid;
bool isOpen = false;

long readCm() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long d = pulseIn(ECHO, HIGH, 25000);
  return d == 0 ? 200 : (long)(d * 0.0343 / 2.0);
}

void setup() {
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  lid.attach(SERVO_PIN); lid.write(10);
}

void loop() {
  long cm = readCm();
  if (cm > 2 && cm < 22 && !isOpen) {
    lid.write(100); isOpen = true; delay(3000);
  } else if (cm >= 25 && isOpen) {
    lid.write(10); isOpen = false; delay(400);
  }
  delay(120);
}`,
    codeSummary: 'Adds hysteresis (open < 22 cm, close >= 25 cm) to prevent fluttering.',
    expectedBehavior: 'Waves hand within 22 cm → lid snaps open cleanly for 3 s → lowers gently once hand clears.',
    steps: makeSteps({
      title: 'Smart Dustbin Robot',
      principle: 'Ultrasonic hysteresis stops the lid from chattering at boundary distances.',
      bom: ['1× Arduino Uno or Nano', '1× HC-SR04 sensor', '1× SG90 servo + stiff arm horn', '1× small hinged plastic bin'],
      roles: ['HC-SR04 detects approach.', 'Servo lifts hinged flap.', 'Hysteresis band smooths open/close state.'],
      assembly: ['Mount HC-SR04 neatly on the upper front rim facing slightly upward.', 'Tape or screw servo inside hinge side pushing up the lightweight flap.'],
      wiring: ['TRIG→D9, ECHO→D10, Servo→D11, shared 5V/GND rails.'],
      codeTips: ['Calibrate closed angle (10°) and open angle (100°) to match your hinge geometry.'],
      uploadTests: ['Wave palm 15 cm above sensor and confirm clean hold and return.'],
      troubleshoot: [
        { issue: 'Lid opens randomly on boot', cause: 'ECHO timeout returning 0', fix: 'Confirm code filters cm > 2 before opening.' },
      ],
      demo: ['Drop a crumpled paper ball hands-free into the bin and watch automatic re-close.'],
    }),
  },

  // ADVANCED (3)
  {
    id: 'iot-controlled-robot',
    title: 'IoT Controlled Robot (ESP32 Web Rover)',
    level: 'Advanced',
    estimatedTime: '4 hrs',
    diagramKey: 'iot',
    shortDescription: 'Wi-Fi robot hosted directly on an ESP32 chip—drive from any phone or laptop browser.',
    workingPrinciple: 'ESP32 creates its own Wi-Fi hotspot and serves HTTP endpoints (/drive?cmd=F) plus live ultrasonic distance telemetry JSON.',
    components: [
      { componentId: 'esp32', name: 'ESP32 DevKit V1', qty: '1', role: 'Wi-Fi AP web server + motor PWM' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Drives 2WD motors cleanly' },
      { componentId: 'ultrasonic-sensor', name: 'HC-SR04 + Divider', qty: '1', role: 'Live obstacle telemetry' },
      { componentId: 'batteries', name: '7.4V Li-ion Pack', qty: '1', role: 'Onboard Wi-Fi + motors power' },
    ],
    pinMap: [
      { component: 'L298N Left', componentPin: 'IN1 / IN2 / ENA', controllerPin: 'GPIO 25 / 26 / 32', wireColor: '#7C3AED' },
      { component: 'L298N Right', componentPin: 'IN3 / IN4 / ENB', controllerPin: 'GPIO 27 / 14 / 33', wireColor: '#EC4899' },
      { component: 'HC-SR04', componentPin: 'TRIG / ECHO (3.3V div)', controllerPin: 'GPIO 5 / 18', wireColor: '#0EA5E9' },
    ],
    arduinoCode: `#include <WiFi.h>
#include <WebServer.h>

WebServer server(80);
const int IN1 = 25, IN2 = 26, ENA = 32;
const int IN3 = 27, IN4 = 14, ENB = 33;

void setMotor(int l, int r) {
  digitalWrite(IN1, l >= 0); digitalWrite(IN2, l < 0);
  analogWrite(ENA, abs(l));
  digitalWrite(IN3, r >= 0); digitalWrite(IN4, r < 0);
  analogWrite(ENB, abs(r));
}

void setup() {
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT); pinMode(ENA, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT); pinMode(ENB, OUTPUT);
  WiFi.softAP("RoboForge-IoT", "robot2026");

  server.on("/drive", []() {
    String cmd = server.arg("cmd");
    if (cmd == "F") setMotor(200, 200);
    else if (cmd == "B") setMotor(-200, -200);
    else if (cmd == "L") setMotor(-180, 180);
    else if (cmd == "R") setMotor(180, -180);
    else setMotor(0, 0);
    server.send(200, "application/json", "{\"ok\":true,\"cmd\":\"" + cmd + "\"}");
  });
  server.begin();
}

void loop() { server.handleClient(); }`,
    codeSummary: 'Standalone ESP32 Wi-Fi Access Point HTTP controller—zero external router required.',
    expectedBehavior: 'Connect to Wi-Fi "RoboForge-IoT", open http://192.168.4.1/drive?cmd=F in a browser to steer live.',
    steps: makeSteps({
      title: 'IoT Controlled Robot',
      principle: 'ESP32 hosts a local Wi-Fi network and translates HTTP GET queries directly into L298N PWM outputs.',
      bom: ['1× ESP32 DevKit V1', '1× L298N driver', '1× 2WD robot kit + 7.4V pack', '1× HC-SR04 + 1k/2k divider'],
      roles: ['ESP32 runs Wi-Fi stack and steering logic.', 'L298N accepts 3.3V inputs cleanly.'],
      assembly: ['Mount ESP32 with PCB antenna pointing away from metal stands.'],
      wiring: ['Use 3.3V-safe GPIO pins listed in the pin map.', 'Power ESP32 VIN from L298N 5V regulated terminal.'],
      codeTips: ['Keep Wi-Fi password ≥ 8 characters or softAP will fall back to open network.'],
      uploadTests: ['Install ESP32 board package in Arduino IDE.', 'Join "RoboForge-IoT" on phone and test /drive?cmd=F then /drive?cmd=S.'],
      troubleshoot: [
        { issue: 'ESP32 brown-out resets on Wi-Fi boot', cause: 'Weak power feed', fix: 'Add 470 µF capacitor across 5V/GND or use charged 7.4V Li-ion.' },
      ],
      demo: ['Drive the rover across the classroom using only a mobile browser URL bar or dashboard.'],
    }),
  },
  {
    id: 'fire-fighting-robot',
    title: 'Fire Fighting Robot',
    level: 'Advanced',
    estimatedTime: '4.5 hrs',
    diagramKey: 'fire',
    shortDescription: 'Autonomous hazard rover using 3 flame sensors and a relay-driven mini pump/fan.',
    workingPrinciple: 'Three directional IR flame sensors locate a candle/flame left, center, or right. Once centered within close range, motors halt and a relay activates a cooling fan or water pump.',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno R3', qty: '1', role: 'Flame priority state machine' },
      { componentId: 'flame-sensor', name: 'IR Flame Sensors', qty: '3', role: 'Left / Center / Right fire triangulation' },
      { componentId: 'gas-sensor', name: 'MQ-2 Smoke Sensor', qty: '1', role: 'Secondary air hazard alert' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Chassis drive' },
      { name: '5V Relay + Mini Pump/Fan', qty: '1', role: 'Extinguisher actuator on A2' },
    ],
    pinMap: [
      { component: 'Flame L / M / R', componentPin: 'D0', controllerPin: 'D2 / D12 / D13', wireColor: '#EC4899' },
      { component: 'Extinguisher Relay', componentPin: 'IN', controllerPin: 'A2', wireColor: '#F97316' },
      { component: 'MQ-2 Gas', componentPin: 'A0', controllerPin: 'A1', wireColor: '#F59E0B' },
      { component: 'L298N', componentPin: 'ENA/IN1/IN2/ENB/IN3/IN4', controllerPin: 'D5/4/3/6/7/8', wireColor: '#7C3AED' },
    ],
    arduinoCode: `const int FLAME_L = 2, FLAME_M = 12, FLAME_R = 13;
const int RELAY_PIN = A2;
const int ENA = 5, IN1 = 4, IN2 = 3, ENB = 6, IN3 = 7, IN4 = 8;

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0); digitalWrite(IN2, l < 0); analogWrite(ENA, abs(l));
  digitalWrite(IN3, r >= 0); digitalWrite(IN4, r < 0); analogWrite(ENB, abs(r));
}

void setup() {
  pinMode(FLAME_L, INPUT); pinMode(FLAME_M, INPUT); pinMode(FLAME_R, INPUT);
  pinMode(RELAY_PIN, OUTPUT); digitalWrite(RELAY_PIN, LOW);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  bool l = digitalRead(FLAME_L) == LOW;
  bool m = digitalRead(FLAME_M) == LOW;
  bool r = digitalRead(FLAME_R) == LOW;

  if (m) {
    drive(0, 0);
    digitalWrite(RELAY_PIN, HIGH); // Activate fan/pump safely
    delay(1800);
    digitalWrite(RELAY_PIN, LOW);
  } else if (l) {
    drive(-130, 130);
  } else if (r) {
    drive(130, -130);
  } else {
    drive(0, 0);
  }
  delay(60);
}`,
    codeSummary: 'Safe active-LOW flame triangulation driving relay actuator A2 only when centered.',
    expectedBehavior: 'Turns toward candle glow left/right; once centered, halts and runs extinguisher fan/pump for 1.8 s.',
    steps: makeSteps({
      title: 'Fire Fighting Robot',
      principle: 'Three angled IR flame sensors triangulate direction; relay isolates high pump current from Arduino.',
      bom: ['1× Arduino Uno', '3× flame sensors', '1× MQ-2 sensor', '1× 5V relay + fan/pump', '1× L298N + 2WD chassis'],
      roles: ['Triad spots fire azimuth.', 'Relay isolates inductive pump spikes.', 'Always supervise open flames closely.'],
      assembly: ['Angle left and right flame modules 35° outward; keep electronics dry and splash-shielded.'],
      wiring: ['Flame D0 pins to D2/D12/D13, Relay IN to A2, MQ-2 A0 to A1.'],
      codeTips: ['Verify whether your relay board is active-HIGH or active-LOW before powering pump!'],
      uploadTests: ['Test indoors away from sunlight using a safe supervised tea-light candle.', 'Use a cooling fan first before adding water.'],
      troubleshoot: [
        { issue: 'Pump stays ON at boot', cause: 'Active-LOW relay board', fix: 'Swap HIGH/LOW for RELAY_PIN initialization.' },
      ],
      demo: ['Place tea-light 40 cm ahead; verify turn-align, stop, and extinguish airflow.'],
    }),
  },
  {
    id: 'autonomous-navigation-robot',
    title: 'Autonomous Navigation Robot',
    level: 'Advanced',
    estimatedTime: '5 hrs',
    diagramKey: 'autonomous',
    shortDescription: 'Multi-zone autonomous explorer blending median-filtered sonar, side IR guards, and non-blocking speed ramping.',
    workingPrinciple: 'Fuses median-3 ultrasonic sampling with dual side IR proximity detectors across 3 velocity zones (Clear > 45 cm, Caution 25–45 cm, Evade < 25 cm).',
    components: [
      { componentId: 'arduino-uno', name: 'Arduino Uno / ESP32', qty: '1', role: 'Runs multi-sensor priority stack' },
      { componentId: 'ultrasonic-sensor', name: 'HC-SR04 + Servo', qty: '1', role: 'Filtered forward & sweep sonar' },
      { componentId: 'ir-sensor', name: 'IR Side Guard Sensors', qty: '2', role: 'Prevents wall clipping on turns' },
      { componentId: 'l298n', name: 'L298N Motor Driver', qty: '1', role: 'Multi-zone PWM drive' },
      { componentId: 'batteries', name: '7.4V Li-ion Pack', qty: '1', role: 'Long-mission power' },
    ],
    pinMap: [
      { component: 'HC-SR04', componentPin: 'TRIG / ECHO', controllerPin: 'D9 / D10', wireColor: '#0EA5E9' },
      { component: 'SG90 Servo', componentPin: 'Signal', controllerPin: 'D11', wireColor: '#F97316' },
      { component: 'Side IR L / R', componentPin: 'OUT', controllerPin: 'D2 / D12', wireColor: '#EC4899' },
      { component: 'L298N', componentPin: 'ENA/IN1/IN2/ENB/IN3/IN4', controllerPin: 'D5/4/3/6/7/8', wireColor: '#7C3AED' },
    ],
    arduinoCode: `#include <Servo.h>
const int TRIG = 9, ECHO = 10, SERVO_PIN = 11;
const int IR_L = 2, IR_R = 12;
const int ENA = 5, IN1 = 4, IN2 = 3, ENB = 6, IN3 = 7, IN4 = 8;
Servo head;

long ping() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);
  long d = pulseIn(ECHO, HIGH, 28000);
  return d == 0 ? 300 : (long)(d * 0.0343 / 2.0);
}

long medianPing() {
  long a = ping(); delay(12); long b = ping(); delay(12); long c = ping();
  if ((a <= b && b <= c) || (c <= b && b <= a)) return b;
  if ((b <= a && a <= c) || (c <= a && a <= b)) return a;
  return c;
}

void drive(int l, int r) {
  digitalWrite(IN1, l >= 0); digitalWrite(IN2, l < 0); analogWrite(ENA, constrain(abs(l), 0, 255));
  digitalWrite(IN3, r >= 0); digitalWrite(IN4, r < 0); analogWrite(ENB, constrain(abs(r), 0, 255));
}

void setup() {
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  pinMode(IR_L, INPUT); pinMode(IR_R, INPUT);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  head.attach(SERVO_PIN); head.write(90);
}

void loop() {
  long d = medianPing();
  bool hitL = digitalRead(IR_L) == LOW;
  bool hitR = digitalRead(IR_R) == LOW;

  if (hitL && !hitR) { drive(150, -150); delay(240); return; }
  if (hitR && !hitL) { drive(-150, 150); delay(240); return; }

  if (d > 45) drive(195, 195);        // Clear zone
  else if (d > 25) drive(130, 130);   // Caution zone
  else {
    drive(0, 0); head.write(150); delay(320); long l = medianPing();
    head.write(30); delay(380); long r = medianPing();
    head.write(90); delay(220);
    drive(-145, -145); delay(260);
    if (l >= r) drive(-165, 165); else drive(165, -165);
    delay(420);
  }
}`,
    codeSummary: 'Combines median-of-3 acoustic filtering, side IR clipping guards, and 3-zone velocity scaling.',
    expectedBehavior: 'Cruises fast in wide rooms, slows smoothly approaching walls, guards corners with side IRs, and escapes dead-ends cleanly.',
    steps: makeSteps({
      title: 'Autonomous Navigation Robot',
      principle: 'Sensor fusion prevents thin-object blind spots while median filtering suppresses false sonar spikes.',
      bom: ['1× Uno or ESP32', '1× HC-SR04 + SG90', '2× IR obstacle guards', '1× L298N + 2WD/4WD chassis + 7.4V pack'],
      roles: ['Sonar looks far ahead.', 'IR side guards catch chair legs.', '3-zone PWM reduces braking inertia.'],
      assembly: ['Mount side IR modules angled 45° outward at front corners.'],
      wiring: ['Side IR L→D2, R→D12; Sonar TRIG→D9, ECHO→D10; Servo→D11; L298N→D3–D8.'],
      codeTips: ['Verify your IR modules output LOW on close reflection (adjust onboard pot!).'],
      uploadTests: ['Block side IRs gently with a hand during airborne bench check.', 'Confirm 3-zone speed drop as a flat board moves from 60 cm → 35 cm → 20 cm.'],
      troubleshoot: [
        { issue: 'Keeps backing up randomly', cause: 'Side IR pot sensitivity too high', fix: 'Turn trim pot counterclockwise until trigger occurs around 8–10 cm.' },
      ],
      demo: ['Run a 2-minute continuous loop through a chair-leg obstacle maze without intervention.'],
    }),
  },
];

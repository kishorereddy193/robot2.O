import { ComponentItem } from '../types';
import { ASSETS } from './assets';

export const COMPONENTS: ComponentItem[] = [
  // CONTROLLERS (4)
  {
    id: 'arduino-uno',
    name: 'Arduino Uno R3',
    shortName: 'Arduino Uno',
    category: 'Controllers',
    voltage: '5V Logic (7–12V Jack)',
    summary: 'Flagship beginner-friendly 8-bit microcontroller board powered by ATmega328P.',
    image: ASSETS.arduinoUno,
    svgKind: 'uno',
    introduction:
      'The Arduino Uno R3 is the most widely used educational microcontroller board in robotics labs worldwide.',
    definition:
      'An open-source development board built around the ATmega328P microcontroller with 14 digital I/O pins, 6 analog inputs, a 16 MHz crystal, and USB-to-serial programming.',
    purpose:
      'Reads sensor values, runs control algorithms in C/C++, and sends logic/PWM signals to motor drivers, LEDs, and servos.',
    workingPrinciple:
      'Flash memory stores your compiled sketch. At power-on, the bootloader starts setup() once and repeats loop() millions of times per second using 5V TTL logic.',
    pins: [
      { pin: 'D0 / D1', name: 'RX / TX', direction: 'I/O', function: 'Hardware UART serial communication (shared with USB)' },
      { pin: 'D3, D5, D6, D9–D11', name: 'PWM ~', direction: 'Output', function: '8-bit Pulse Width Modulation for motor speed or dimming' },
      { pin: 'D2, D3', name: 'INT0 / INT1', direction: 'Input', function: 'External hardware interrupts for encoders' },
      { pin: 'A0–A5', name: 'Analog In', direction: 'Input', function: '10-bit ADC (0–1023) for 0–5V sensors' },
      { pin: '5V / 3.3V / GND', name: 'Power Rails', direction: 'Power', function: 'Regulated supplies and common ground reference' },
    ],
    specs: [
      { label: 'Microcontroller', value: 'ATmega328P' },
      { label: 'Operating Voltage', value: '5V' },
      { label: 'Input Voltage (Barrel)', value: '7–12V DC' },
      { label: 'Clock Speed', value: '16 MHz' },
      { label: 'Flash / SRAM', value: '32 KB / 2 KB' },
      { label: 'Max Current per Pin', value: '20 mA recommended (40 mA max)' },
    ],
    applications: ['Obstacle avoiding cars', 'Line follower bots', 'Smart dustbins', 'Classroom sensor stations'],
    connectionNote: 'Never power DC motors directly from the 5V pin; use an external battery and L298N/L293D driver with common GND.',
    wiringPairs: [
      { from: 'USB / 9V Barrel', to: 'Board Power', wireColor: '#EF4444', note: 'Main board power input' },
      { from: '5V Header', to: 'Sensor VCC', wireColor: '#F97316', note: 'Low-current logic sensors only' },
      { from: 'GND Header', to: 'Common GND Rail', wireColor: '#1E293B', note: 'Tie all grounds together' },
    ],
    exampleCode: `void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  digitalWrite(13, HIGH);
  Serial.println("Uno heartbeat ON");
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`,
    codeNote: 'Verifies USB communication and onboard pin 13 LED.',
  },
  {
    id: 'arduino-nano',
    name: 'Arduino Nano',
    shortName: 'Arduino Nano',
    category: 'Controllers',
    voltage: '5V Logic (7–12V VIN)',
    summary: 'Compact breadboard-friendly ATmega328P board for lightweight robots.',
    svgKind: 'nano',
    introduction: 'The Arduino Nano packs nearly identical features to the Uno into a tiny 18 × 45 mm footprint.',
    definition: 'A miniature, breadboard-mountable microcontroller board using the surface-mount ATmega328P.',
    purpose: 'Ideal when chassis space and weight are tight, such as line followers or wearable electronics.',
    workingPrinciple: 'Runs the same Arduino C++ sketches as the Uno while adding two extra analog-only pins (A6, A7).',
    pins: [
      { pin: 'D2–D13', name: 'Digital I/O', direction: 'I/O', function: '12 general-purpose digital pins (6 PWM)' },
      { pin: 'A0–A7', name: 'Analog In', direction: 'Input', function: '8 analog inputs (A6/A7 are input only)' },
      { pin: 'VIN', name: 'Unregulated In', direction: 'Power', function: 'Accepts 7–12V regulated down to 5V' },
      { pin: '5V / GND', name: 'Logic Power', direction: 'Power', function: 'Regulated 5V rail and Ground' },
    ],
    specs: [
      { label: 'Microcontroller', value: 'ATmega328P' },
      { label: 'Dimensions', value: '45 × 18 mm' },
      { label: 'Logic Voltage', value: '5V' },
      { label: 'Flash / SRAM', value: '32 KB / 2 KB' },
    ],
    applications: ['Mini line followers', 'Compact Bluetooth cars', 'Embedded sensor nodes'],
    connectionNote: 'Plug the Nano across the center trench of a breadboard so left and right header pins stay isolated.',
    wiringPairs: [
      { from: 'Battery + (7.4V)', to: 'VIN', wireColor: '#EF4444', note: 'Regulated internally to 5V' },
      { from: 'Battery −', to: 'GND', wireColor: '#1E293B', note: 'Common ground' },
    ],
    exampleCode: `const int SENSOR_PIN = A6; // Extra Nano analog input
void setup() { Serial.begin(9600); }
void loop() {
  Serial.println(analogRead(SENSOR_PIN));
  delay(200);
}`,
    codeNote: 'Reads analog input A6, unique to SMD Nano boards.',
  },
  {
    id: 'esp32',
    name: 'ESP32 DevKit V1',
    shortName: 'ESP32',
    category: 'Controllers',
    voltage: '3.3V Logic (5V USB/VIN)',
    summary: 'Dual-core 240 MHz controller with built-in Wi-Fi and Bluetooth for IoT robots.',
    svgKind: 'esp32',
    introduction: 'The ESP32 bridges classic microcontroller robots and modern wireless web-controlled IoT platforms.',
    definition: 'A 32-bit dual-core Xtensa LX6 SoC featuring integrated 2.4 GHz Wi-Fi, Bluetooth Classic, and BLE.',
    purpose: 'Replaces separate Arduino + Wi-Fi/Bluetooth shields in smart home and web-driven robots.',
    workingPrinciple: 'Runs FreeRTOS across two cores—one can handle wireless networking while the second drives precise timers.',
    pins: [
      { pin: 'GPIO 12–33', name: 'General I/O', direction: 'I/O', function: '3.3V digital, PWM (LEDC), touch, and ADC' },
      { pin: 'GPIO 21 / 22', name: 'I2C SDA/SCL', direction: 'Bus', function: 'Default bus for OLEDs and IMUs' },
      { pin: 'GPIO 34–39', name: 'Input-Only ADC', direction: 'Input', function: 'Analog sensors without internal pull-up' },
      { pin: 'VIN / 3V3 / GND', name: 'Power', direction: 'Power', function: '5V input regulated to 3.3V logic' },
    ],
    specs: [
      { label: 'CPU', value: 'Dual-Core 240 MHz' },
      { label: 'Wireless', value: 'Wi-Fi 802.11 b/g/n + BT/BLE' },
      { label: 'GPIO Voltage', value: '3.3V ONLY (not 5V tolerant)' },
      { label: 'ADC Resolution', value: '12-bit (0–4095)' },
    ],
    applications: ['Wi-Fi web rover', 'ESP32 Bluetooth car', 'Cloud telemetry monitor'],
    connectionNote: 'Use a resistor voltage divider on any 5V sensor echo line (like HC-SR04) before feeding an ESP32 GPIO.',
    wiringPairs: [
      { from: '5V Regulator', to: 'VIN', wireColor: '#EF4444', note: 'Onboard AMS1117 steps down to 3.3V' },
      { from: 'GPIO 25 / 26', to: 'L298N IN1 / IN2', wireColor: '#0EA5E9', note: '3.3V logic cleanly drives L298N inputs' },
    ],
    exampleCode: `#include <WiFi.h>
void setup() {
  Serial.begin(115200);
  WiFi.softAP("RoboForge-Bot", "robotics123");
  Serial.print("AP IP: ");
  Serial.println(WiFi.softAPIP());
}
void loop() {}`,
    codeNote: 'Creates a standalone Wi-Fi hotspot for offline classroom rover control.',
  },
  {
    id: 'raspberry-pi',
    name: 'Raspberry Pi 4 / 5',
    shortName: 'Raspberry Pi',
    category: 'Controllers',
    voltage: '3.3V GPIO (5V USB-C)',
    summary: 'Single-board Linux computer for computer vision, AI navigation, and ROS.',
    svgKind: 'rpi',
    introduction: 'When a robot needs cameras, voice processing, or map planning, a Raspberry Pi steps in as the high-level brain.',
    definition: 'A credit-card-sized single-board computer (SBC) running Raspberry Pi OS with HDMI, USB, Ethernet, Wi-Fi, and a 40-pin GPIO header.',
    purpose: 'Executes Python, OpenCV vision pipelines, web servers, and ROS nodes alongside microcontrollers.',
    workingPrinciple: 'Boots Linux from microSD storage and coordinates high-level decisions while delegating strict PWM/motor loops over USB serial to an Arduino or motor HAT.',
    pins: [
      { pin: 'GPIO 2 / 3', name: 'I2C1 SDA/SCL', direction: 'Bus', function: 'Connects sensors and servo HATs' },
      { pin: 'GPIO 14 / 15', name: 'UART TX/RX', direction: 'Serial', function: 'Talks to microcontrollers or GPS' },
      { pin: '5V / 3.3V / GND', name: 'Power Header', direction: 'Power', function: 'Board supply rails (low GPIO current)' },
    ],
    specs: [
      { label: 'Architecture', value: 'Quad-Core ARM Cortex-A72/A76' },
      { label: 'RAM Options', value: '2 GB / 4 GB / 8 GB' },
      { label: 'GPIO Voltage', value: '3.3V ONLY (16 mA max/pin)' },
      { label: 'Power Supply', value: '5V 3A–5A USB-C' },
    ],
    applications: ['Camera-guided rover', 'Object tracking arm', 'ROS autonomous lab platform'],
    connectionNote: 'Always shut down Linux cleanly before cutting battery power to prevent microSD card corruption.',
    wiringPairs: [
      { from: 'USB Port', to: 'Arduino Uno', wireColor: '#0EA5E9', note: 'Sends high-level steering commands via Serial' },
      { from: '5V 3A BEC', to: 'USB-C Power', wireColor: '#EF4444', note: 'Clean regulated supply required' },
    ],
    exampleCode: `# Python example (runs on Raspberry Pi, sends Serial to Arduino)
import serial, time
bot = serial.Serial('/dev/ttyACM0', 9600, timeout=1)
time.sleep(2)
bot.write(b'F')  # Command forward
print("Sent forward command")`,
    codeNote: 'Requires pyserial on Raspberry Pi OS; paired Arduino reads b"F".',
  },

  // SENSORS (7)
  {
    id: 'ultrasonic-sensor',
    name: 'Ultrasonic Sensor (HC-SR04)',
    shortName: 'HC-SR04 Ultrasonic',
    category: 'Sensors',
    voltage: '5V DC',
    summary: 'Non-contact acoustic rangefinder measuring 2 cm to 400 cm distance.',
    svgKind: 'ultrasonic',
    introduction: 'The HC-SR04 acts as a robot’s sonar eyes, bouncing ultrasonic sound off walls and objects.',
    definition: 'An acoustic distance module featuring separate 40 kHz transmitter (T) and receiver (R) transducers.',
    purpose: 'Detects obstacles reliably across most solid materials regardless of room lighting or color.',
    workingPrinciple: 'Sending a 10 µs HIGH pulse on TRIG emits 8 sonar bursts. ECHO stays HIGH for the round-trip travel time of the reflected wave.',
    pins: [
      { pin: 'VCC', name: 'Power +', direction: 'Power', function: '5V DC regulated supply' },
      { pin: 'TRIG', name: 'Trigger', direction: 'Input', function: '10 µs HIGH pulse starts measurement' },
      { pin: 'ECHO', name: 'Echo Out', direction: 'Output', function: '5V pulse width equals sound travel time' },
      { pin: 'GND', name: 'Ground', direction: 'Power', function: '0V reference' },
    ],
    specs: [
      { label: 'Operating Range', value: '2 cm – 400 cm' },
      { label: 'Frequency', value: '40 kHz' },
      { label: 'Measuring Angle', value: '≈ 15° cone' },
      { label: 'Supply Current', value: '15 mA' },
    ],
    applications: ['Obstacle avoiding robot', 'Smart dustbin lid opener', 'Liquid level monitor'],
    connectionNote: 'On 3.3V boards like ESP32, pass ECHO through a 1kΩ / 2kΩ voltage divider to protect the GPIO.',
    wiringPairs: [
      { from: 'VCC', to: 'Arduino 5V', wireColor: '#EF4444', note: '5V supply' },
      { from: 'GND', to: 'Arduino GND', wireColor: '#1E293B', note: 'Common ground' },
      { from: 'TRIG', to: 'Arduino D9', wireColor: '#0EA5E9', note: 'Output trigger pin' },
      { from: 'ECHO', to: 'Arduino D10', wireColor: '#10B981', note: 'Input echo pulse pin' },
    ],
    exampleCode: `const int TRIG = 9, ECHO = 10;
void setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); Serial.begin(9600); }
void loop() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long cm = pulseIn(ECHO, HIGH, 30000) * 0.0343 / 2;
  Serial.println(cm);
  delay(150);
}`,
    codeNote: 'Matches Build Lab Obstacle Avoiding Robot pins D9/D10.',
  },
  {
    id: 'ir-sensor',
    name: 'IR Reflectance / Obstacle Sensor',
    shortName: 'IR Sensor',
    category: 'Sensors',
    voltage: '3.3V – 5V DC',
    summary: 'Short-range infrared transmitter/receiver for line tracking and proximity.',
    svgKind: 'ir',
    introduction: 'IR sensors spot dark black tape against white floors and catch close obstacles instantly.',
    definition: 'An optical module combining an infrared LED, photodiode receiver, LM393 comparator IC, and sensitivity trimmer pot.',
    purpose: 'Distinguishes reflective light surfaces from absorbent black lines for line-following robots.',
    workingPrinciple: 'White surfaces bounce IR light back to the photodiode (LOW output on common modules). Black tape absorbs IR light (HIGH output).',
    pins: [
      { pin: 'VCC', name: 'Power +', direction: 'Power', function: '3.3V or 5V DC' },
      { pin: 'GND', name: 'Ground', direction: 'Power', function: '0V reference' },
      { pin: 'OUT / D0', name: 'Digital Out', direction: 'Output', function: 'LOW on white/reflective, HIGH on black/absent' },
    ],
    specs: [
      { label: 'Detection Range', value: '2 – 30 cm (adjustable)' },
      { label: 'Wavelength', value: '940 nm infrared' },
      { label: 'Comparator', value: 'LM393 dual op-amp' },
    ],
    applications: ['Line following robot', 'Edge / cliff detection', 'Touchless counters'],
    connectionNote: 'Mount sensors 5–10 mm above the floor and tune the blue potentiometer under actual room lighting.',
    wiringPairs: [
      { from: 'Left IR OUT', to: 'Arduino D2', wireColor: '#F97316', note: 'Digital input' },
      { from: 'Right IR OUT', to: 'Arduino D12', wireColor: '#EC4899', note: 'Digital input' },
    ],
    exampleCode: `const int IR_LEFT = 2;
void setup() { pinMode(IR_LEFT, INPUT); Serial.begin(9600); }
void loop() {
  Serial.println(digitalRead(IR_LEFT) == HIGH ? "BLACK LINE" : "WHITE FLOOR");
  delay(100);
}`,
    codeNote: 'Verify polarity on your specific module—indicator LED lights when reflecting white.',
  },
  {
    id: 'temperature-sensor',
    name: 'Temperature Sensor (TMP36)',
    shortName: 'TMP36 Temp',
    category: 'Sensors',
    voltage: '2.7V – 5.5V DC',
    summary: 'Precision analog temperature sensor outputting 10 mV per degree Celsius.',
    svgKind: 'temp',
    introduction: 'A simple 3-pin analog sensor that needs zero external libraries to read accurate ambient temperatures.',
    definition: 'A low-voltage solid-state centigrade sensor whose output voltage varies linearly with temperature.',
    purpose: 'Monitors battery/enclosure overheating, room climate, or thermal experiments.',
    workingPrinciple: 'At 25 °C the output voltage is 750 mV, shifting +10 mV for every +1 °C change.',
    pins: [
      { pin: 'Pin 1 (Flat left)', name: 'Vs', direction: 'Power', function: '2.7V – 5.5V DC' },
      { pin: 'Pin 2 (Center)', name: 'Vout', direction: 'Output', function: 'Analog voltage linear to °C' },
      { pin: 'Pin 3 (Right)', name: 'GND', direction: 'Power', function: '0V reference' },
    ],
    specs: [
      { label: 'Range', value: '−40 °C to +125 °C' },
      { label: 'Scale Factor', value: '10 mV / °C' },
      { label: 'Accuracy', value: '±2 °C typical' },
    ],
    applications: ['Battery thermal guard', 'Smart greenhouse bot', 'Weather station'],
    connectionNote: 'Double-check flat face orientation! Reversing Vs and GND heats the sensor rapidly.',
    wiringPairs: [
      { from: 'Vout (Center)', to: 'Arduino A0', wireColor: '#F97316', note: '10-bit analog read' },
    ],
    exampleCode: `void setup() { Serial.begin(9600); }
void loop() {
  float volts = analogRead(A0) * (5.0 / 1024.0);
  float tempC = (volts - 0.5) * 100.0;
  Serial.println(tempC);
  delay(1000);
}`,
    codeNote: 'Subtracting 0.5V handles negative Celsius offsets cleanly.',
  },
  {
    id: 'humidity-sensor',
    name: 'Humidity & Temp Sensor (DHT22)',
    shortName: 'DHT22 Humidity',
    category: 'Sensors',
    voltage: '3.3V – 5V DC',
    summary: 'Calibrated digital module measuring relative humidity and temperature over 1 wire.',
    svgKind: 'humidity',
    introduction: 'The DHT22 delivers reliable environmental readings for agricultural and IoT monitoring robots.',
    definition: 'A capacitive humidity sensor paired with an NTC thermistor and internal ADC broadcasting calibrated digital frames.',
    purpose: 'Tracks environmental moisture and air temperature accurately without manual analog math.',
    workingPrinciple: 'Polled once every 2 seconds over a single bidirectional data wire with a 10 kΩ pull-up resistor.',
    pins: [
      { pin: '1', name: 'VCC', direction: 'Power', function: '3.3V – 5V DC' },
      { pin: '2', name: 'DATA', direction: 'I/O', function: 'Single-wire digital signal' },
      { pin: '3', name: 'NC', direction: 'None', function: 'Not connected' },
      { pin: '4', name: 'GND', direction: 'Power', function: 'Ground' },
    ],
    specs: [
      { label: 'Humidity Range', value: '0 – 100% RH (±2%)' },
      { label: 'Temp Range', value: '−40 °C to +80 °C' },
      { label: 'Sample Rate', value: 'Max 0.5 Hz (every 2 s)' },
    ],
    applications: ['IoT climate rover', 'Smart irrigation bot', 'Indoor air quality monitor'],
    connectionNote: 'Install the DHT sensor library in Arduino IDE and place a 10 kΩ resistor between VCC and DATA on bare 4-pin units.',
    wiringPairs: [
      { from: 'DATA', to: 'Arduino D2', wireColor: '#0EA5E9', note: '10kΩ pull-up to VCC' },
    ],
    exampleCode: `#include <DHT.h>
DHT dht(2, DHT22);
void setup() { Serial.begin(9600); dht.begin(); }
void loop() {
  delay(2000);
  Serial.print("RH %: "); Serial.println(dht.readHumidity());
  Serial.print("Temp C: "); Serial.println(dht.readTemperature());
}`,
    codeNote: 'Requires Adafruit DHT Sensor library installed in Arduino IDE.',
  },
  {
    id: 'pir-sensor',
    name: 'PIR Motion Sensor (HC-SR501)',
    shortName: 'PIR Sensor',
    category: 'Sensors',
    voltage: '5V – 12V DC',
    summary: 'Passive infrared detector that senses warm moving humans or pets.',
    svgKind: 'pir',
    introduction: 'The domed white Fresnel lens collects subtle body-heat infrared shifts across a wide room.',
    definition: 'A pyroelectric passive infrared module that emits a 3.3V HIGH pulse when warm objects move across its dual sensor elements.',
    purpose: 'Triggers security alerts, interactive greeting robots, and power-saving wakeups.',
    workingPrinciple: 'Does not emit any beam; it detects changes in ambient IR radiation passing across segmented Fresnel lens zones.',
    pins: [
      { pin: 'VCC', name: 'Power +', direction: 'Power', function: '5V DC' },
      { pin: 'OUT', name: 'Motion Out', direction: 'Output', function: '3.3V HIGH when motion detected' },
      { pin: 'GND', name: 'Ground', direction: 'Power', function: '0V reference' },
    ],
    specs: [
      { label: 'Range', value: '3 – 7 meters (adjustable)' },
      { label: 'Field of View', value: '≈ 110° cone' },
      { label: 'Warmup Time', value: '30–60 s on boot' },
    ],
    applications: ['Sentry patrol robot', 'Smart lighting', 'Interactive mascot wake-up'],
    connectionNote: 'Wait ~30 seconds after power-on for the sensor to calibrate its background room reading.',
    wiringPairs: [
      { from: 'OUT', to: 'Arduino D2', wireColor: '#F97316', note: '3.3V HIGH reads safely as HIGH on 5V Uno' },
    ],
    exampleCode: `void setup() { pinMode(2, INPUT); Serial.begin(9600); }
void loop() {
  if (digitalRead(2) == HIGH) Serial.println("Motion detected!");
  delay(250);
}`,
    codeNote: 'Adjust the two orange trimmers for delay time and range sensitivity.',
  },
  {
    id: 'flame-sensor',
    name: 'Flame Sensor (IR Photodiode)',
    shortName: 'Flame Sensor',
    category: 'Sensors',
    voltage: '3.3V – 5V DC',
    summary: 'Detects 760–1100 nm infrared light emitted by open flames.',
    svgKind: 'flame',
    introduction: 'Essential for fire-fighting robot demonstrations using a candle or lighter test source.',
    definition: 'A narrow-band IR receiver diode with comparator module sensitive specifically to flame wavelengths.',
    purpose: 'Identifies fire heading left, center, or right so a rover steers straight toward the heat source to extinguish it.',
    workingPrinciple: 'Strong flame IR lowers receiver resistance, triggering D0 LOW and lowering analog output A0 proportionally.',
    pins: [
      { pin: 'VCC / GND', name: 'Power', direction: 'Power', function: '3.3V–5V DC' },
      { pin: 'D0', name: 'Digital Out', direction: 'Output', function: 'LOW when flame exceeds threshold' },
      { pin: 'A0', name: 'Analog Out', direction: 'Output', function: 'Lower value means closer/stronger flame' },
    ],
    specs: [
      { label: 'Wavelength', value: '760 – 1100 nm' },
      { label: 'Detection Angle', value: '≈ 60°' },
      { label: 'Test Range', value: 'Up to ~80 cm (open flame)' },
    ],
    applications: ['Fire fighting robot', 'Safety alarm cart', 'Lab hazard monitor'],
    connectionNote: 'Shield sensors from direct sunlight and incandescent bulbs to minimize false flame alerts.',
    wiringPairs: [
      { from: 'D0 (Left/Mid/Right)', to: 'D2 / D12 / D13', wireColor: '#EC4899', note: 'Active LOW flame trigger' },
    ],
    exampleCode: `const int FLAME_MID = 12;
void setup() { pinMode(FLAME_MID, INPUT); Serial.begin(9600); }
void loop() {
  Serial.println(digitalRead(FLAME_MID) == LOW ? "FLAME DETECTED" : "Clear");
  delay(150);
}`,
    codeNote: 'Most commercial modules pull D0 LOW when a flame is seen.',
  },
  {
    id: 'gas-sensor',
    name: 'Gas & Smoke Sensor (MQ-2)',
    shortName: 'MQ-2 Gas Sensor',
    category: 'Sensors',
    voltage: '5V DC (Heater ~150 mA)',
    summary: 'Chemiresistive sensor detecting LPG, smoke, propane, and combustible gases.',
    svgKind: 'gas',
    introduction: 'The MQ-2 adds chemical hazard awareness to safety scouting and firefighting robots.',
    definition: 'A tin-dioxide (SnO₂) heated semiconductor gas detector behind a protective stainless-steel mesh.',
    purpose: 'Detects elevated smoke or flammable gas leaks before deploying alarms or ventilation.',
    workingPrinciple: 'Internal heating wire warms the sensing layer; combustible gas molecules increase conductivity and raise analog output voltage.',
    pins: [
      { pin: 'VCC', name: 'Heater + Logic', direction: 'Power', function: '5V DC (~150 mA continuous)' },
      { pin: 'GND', name: 'Ground', direction: 'Power', function: '0V reference' },
      { pin: 'A0', name: 'Analog Gas Level', direction: 'Output', function: '0–5V proportional concentration' },
      { pin: 'D0', name: 'Threshold Alarm', direction: 'Output', function: 'LOW when gas exceeds pot setpoint' },
    ],
    specs: [
      { label: 'Target Gases', value: 'LPG, Smoke, CH₄, H₂, Alcohol' },
      { label: 'Concentration', value: '300 – 10,000 ppm' },
      { label: 'Heater Current', value: '≈ 150 mA @ 5V' },
    ],
    applications: ['Gas leak inspection bot', 'Fire scout robot', 'Air safety monitor'],
    connectionNote: 'The metal mesh naturally gets warm during normal operation; allow 20–60 s warmup for stable baseline readings.',
    wiringPairs: [
      { from: 'A0', to: 'Arduino A1', wireColor: '#F97316', note: 'Continuous gas reading' },
    ],
    exampleCode: `void setup() { Serial.begin(9600); }
void loop() {
  int val = analogRead(A1);
  Serial.println(val > 400 ? "HIGH SMOKE/GAS" : "Air nominal");
  delay(500);
}`,
    codeNote: 'Calibrate baseline clean-air threshold in your actual room.',
  },

  // MOTORS (3)
  {
    id: 'dc-motor',
    name: 'BO Geared DC Motor',
    shortName: 'DC Geared Motor',
    category: 'Motors',
    voltage: '3V – 12V DC',
    summary: 'Affordable yellow plastic-gearbox motors powering 2WD and 4WD student robots.',
    svgKind: 'dc-motor',
    introduction: 'The unmistakable yellow BO motor is the workhorse drivetrain behind starter robot kits.',
    definition: 'A brushed DC electric motor paired with an internal plastic reduction gearbox (~1:48) that trades speed for wheel torque.',
    purpose: 'Spins robot wheels continuously in either direction with enough torque to carry batteries and sensors.',
    workingPrinciple: 'Passing current through internal armature coils creates a magnetic force spinning the shaft; reversing polarity reverses spin.',
    pins: [
      { pin: 'Lead A', name: 'Terminal +/−', direction: 'Input', function: 'Connects to driver OUT1 / OUT3' },
      { pin: 'Lead B', name: 'Terminal −/+', direction: 'Input', function: 'Connects to driver OUT2 / OUT4' },
    ],
    specs: [
      { label: 'Typical Voltage', value: '6V – 9V DC' },
      { label: 'No-Load Speed', value: '≈ 180–250 RPM @ 6V' },
      { label: 'Stall Current', value: '≈ 600–900 mA' },
    ],
    applications: ['Obstacle avoiding car', 'Line follower', 'Bluetooth rover'],
    connectionNote: 'Always drive through an H-bridge (L298N or L293D). Twist wires firmly and add heat-shrink or zip-tie strain relief to fragile copper lugs.',
    wiringPairs: [
      { from: 'Motor Tabs', to: 'L298N OUT1 / OUT2', wireColor: '#F59E0B', note: 'Swap pair if wheel runs backward' },
    ],
    exampleCode: `// Controlled through L298N driver pins
digitalWrite(4, HIGH);
digitalWrite(3, LOW);
analogWrite(5, 180);`,
    codeNote: 'PWM value 180 sets ~70% forward speed safely.',
  },
  {
    id: 'servo-motor',
    name: 'Micro Servo Motor (SG90)',
    shortName: 'SG90 Servo',
    category: 'Motors',
    voltage: '4.8V – 6V DC',
    summary: 'Closed-loop positional motor rotating precisely between 0° and 180°.',
    svgKind: 'servo',
    introduction: 'Servos turn a simple single signal wire into repeatable angle positioning for radar heads and robot arms.',
    definition: 'A compact geared motor with internal feedback potentiometer and control board regulating shaft angle via 50 Hz PWM pulses.',
    purpose: 'Swivels ultrasonic sensors, lifts smart dustbin lids, and drives lightweight 4-DOF arm joints.',
    workingPrinciple: 'Pulse widths between 1.0 ms (0°), 1.5 ms (90°), and 2.0 ms (180°) sent every 20 ms command exact shaft position.',
    pins: [
      { pin: 'Brown / Black', name: 'GND', direction: 'Power', function: 'Common Ground' },
      { pin: 'Red', name: 'VCC (+5V)', direction: 'Power', function: '4.8V–6V external supply recommended' },
      { pin: 'Orange / Yellow', name: 'PWM Signal', direction: 'Input', function: '50 Hz control pulse from MCU' },
    ],
    specs: [
      { label: 'Torque', value: '≈ 1.8 kg·cm @ 4.8V' },
      { label: 'Angle Range', value: '0° – 180°' },
      { label: 'Weight', value: '9 g' },
    ],
    applications: ['Ultrasonic scanner head', 'Smart dustbin lid', '4-DOF desktop robotic arm'],
    connectionNote: 'Use an external 5V 2A supply whenever driving 2 or more servos simultaneously so Arduino USB does not brown out.',
    wiringPairs: [
      { from: 'Orange Signal', to: 'Arduino D11', wireColor: '#F97316', note: 'Servo.attach(11)' },
      { from: 'Red / Brown', to: '5V / GND', wireColor: '#EF4444', note: 'Use external rail for multi-servo arms' },
    ],
    exampleCode: `#include <Servo.h>
Servo s;
void setup() { s.attach(11); s.write(90); }
void loop() { s.write(30); delay(600); s.write(150); delay(600); }`,
    codeNote: 'Standard Arduino Servo library generates 50 Hz control pulses automatically.',
  },
  {
    id: 'stepper-motor',
    name: 'Stepper Motor (28BYJ-48)',
    shortName: 'Stepper Motor',
    category: 'Motors',
    voltage: '5V DC (via ULN2003)',
    summary: 'Brushless motor stepping in exact repeatable fractions of a revolution.',
    svgKind: 'stepper',
    introduction: 'When open-loop precision rotation matters more than top speed, stepper motors shine.',
    definition: 'A 4-phase unipolar permanent-magnet geared stepper rotating in discrete indexed pulses (2048 steps/rev full-step geared).',
    purpose: 'Turns turret cameras, conveyor drums, and plotter axes accurately without encoders.',
    workingPrinciple: 'Energizing internal stator coils sequentially pulls the rotor forward one exact step per pulse.',
    pins: [
      { pin: 'IN1–IN4', name: 'Driver Inputs', direction: 'Input', function: 'Connect to ULN2003 board & Arduino D8–D11' },
      { pin: '5V / GND', name: 'Supply', direction: 'Power', function: 'External 5V supply on ULN2003' },
    ],
    specs: [
      { label: 'Gear Ratio', value: '1 : 64' },
      { label: 'Steps / Revolution', value: '2048 (full-step output shaft)' },
      { label: 'Driver IC', value: 'ULN2003 Darlington array' },
    ],
    applications: ['360° lidar/sonar turret', 'Automated sorter wheel', 'Mini CNC plotter'],
    connectionNote: 'Do not force the shaft by hand while powered or you may skip steps and damage plastic reduction gears.',
    wiringPairs: [
      { from: 'ULN2003 IN1–IN4', to: 'Arduino D8–D11', wireColor: '#0EA5E9', note: 'Sequence coils cleanly' },
    ],
    exampleCode: `#include <Stepper.h>
Stepper myStepper(2048, 8, 10, 9, 11);
void setup() { myStepper.setSpeed(10); }
void loop() { myStepper.step(512); delay(500); } // Quarter turn`,
    codeNote: 'Notice pin order (8, 10, 9, 11) for proper 28BYJ-48 coil firing sequence.',
  },

  // MOTOR DRIVERS (2)
  {
    id: 'l298n',
    name: 'L298N Dual H-Bridge Driver',
    shortName: 'L298N Driver',
    category: 'Motor Drivers',
    voltage: '5V–35V Motor Supply',
    summary: 'Rugged dual-channel module driving two DC motors with heatsink protection.',
    svgKind: 'l298n',
    introduction: 'The red L298N PCB module is the classic powerhouse driver in beginner and intermediate mobile robots.',
    definition: 'A monolithic dual full-bridge driver capable of handling up to 2A continuous peak per channel with screw terminals.',
    purpose: 'Safely amplifies 5V/3.3V microcontroller logic into high-current bidirectional wheel power.',
    workingPrinciple: 'Internal transistor pairs switch diagonally (controlled by IN1–IN4) while ENA/ENB modulate power via PWM.',
    pins: [
      { pin: '12V / VMS', name: 'Motor Supply +', direction: 'Power', function: '6V–12V battery positive' },
      { pin: 'GND', name: 'Common Ground', direction: 'Power', function: 'Connect battery − AND Arduino GND' },
      { pin: '5V', name: 'Regulator Out', direction: 'Power', function: 'Outputs 5V when 5V jumper is fitted (≤12V)' },
      { pin: 'ENA / IN1 / IN2', name: 'Channel A', direction: 'Input', function: 'Left motor PWM speed & direction' },
      { pin: 'ENB / IN3 / IN4', name: 'Channel B', direction: 'Input', function: 'Right motor PWM speed & direction' },
      { pin: 'OUT1–OUT4', name: 'Motor Outputs', direction: 'Output', function: 'Wire directly to left & right DC motors' },
    ],
    specs: [
      { label: 'Channels', value: '2 DC motors or 1 stepper' },
      { label: 'Continuous Current', value: '2A per channel max' },
      { label: 'Voltage Drop', value: '≈ 1.8–2.2V across bridge' },
    ],
    applications: ['2WD & 4WD robot cars', 'Firefighting rover', 'IoT patrol car'],
    connectionNote: 'Remove ENA/ENB jumper caps before attaching PWM pins. Expect ~2V drop, so use 7.4V Li-ion or 9V pack instead of weak 4×AA.',
    wiringPairs: [
      { from: 'ENA / IN1 / IN2', to: 'D5 / D4 / D3', wireColor: '#0EA5E9', note: 'Left channel control' },
      { from: 'ENB / IN3 / IN4', to: 'D6 / D7 / D8', wireColor: '#EC4899', note: 'Right channel control' },
    ],
    exampleCode: `analogWrite(5, 190); // Left speed
digitalWrite(4, HIGH); digitalWrite(3, LOW); // Forward`,
    codeNote: 'Standard pinout matches RoboForge Obstacle, Line, and Bluetooth robots.',
  },
  {
    id: 'l293d',
    name: 'L293D Dual H-Bridge IC',
    shortName: 'L293D Driver',
    category: 'Motor Drivers',
    voltage: '4.5V–36V Motor Supply',
    summary: 'Compact 16-pin DIP H-bridge chip ideal for breadboard motor experiments.',
    svgKind: 'l293d',
    introduction: 'A space-saving integrated circuit that drops directly onto any breadboard across the center trench.',
    definition: 'A quadruple high-current half-H driver providing up to 600 mA per channel with built-in clamp diodes.',
    purpose: 'Drives lightweight micro geared motors directly inside compact breadboard builds.',
    workingPrinciple: 'Pairs half-bridges to reverse current polarity across two DC motors independently.',
    pins: [
      { pin: '1 / 9', name: 'EN1,2 / EN3,4', direction: 'Input', function: 'PWM enable pins' },
      { pin: '2, 7 / 10, 15', name: 'IN1–IN4', direction: 'Input', function: 'Direction logic inputs' },
      { pin: '3, 6 / 11, 14', name: 'OUT1–OUT4', direction: 'Output', function: 'Motor coil leads' },
      { pin: '4, 5, 12, 13', name: 'GND', direction: 'Power', function: 'Ground + heatsink pins' },
      { pin: '8 / 16', name: 'VCC2 / VCC1', direction: 'Power', function: 'Motor voltage (8) & 5V logic (16)' },
    ],
    specs: [
      { label: 'Current / Channel', value: '600 mA continuous (1.2A peak)' },
      { label: 'Package', value: '16-pin DIP' },
      { label: 'Clamp Diodes', value: 'Integrated internal protection' },
    ],
    applications: ['Mini breadboard robot', 'Small actuator control'],
    connectionNote: 'Do not confuse VCC1 (pin 16 = 5V logic) with VCC2 (pin 8 = motor battery).',
    wiringPairs: [
      { from: 'Pin 16 (VCC1)', to: '5V Logic Rail', wireColor: '#EF4444', note: 'Chip logic supply' },
      { from: 'Pin 8 (VCC2)', to: 'Motor Battery +', wireColor: '#F97316', note: 'Separate motor power' },
    ],
    exampleCode: `pinMode(9, OUTPUT); pinMode(4, OUTPUT); pinMode(3, OUTPUT);
digitalWrite(4, HIGH); digitalWrite(3, LOW); analogWrite(9, 175);`,
    codeNote: 'Identical logical truth table to L298N.',
  },

  // POWER SUPPLY (3)
  {
    id: 'batteries',
    name: 'Li-ion 18650 (7.4V) / AA Battery Packs',
    shortName: 'Batteries',
    category: 'Power Supply',
    voltage: '7.4V – 9V DC',
    summary: 'High-discharge portable energy packs keeping motors and MCUs running reliably.',
    svgKind: 'battery',
    introduction: 'Most mystery robot bugs actually come from weak batteries like rectangular 9V smoke-detector cells.',
    definition: 'Rechargeable lithium-ion (2× 18650 in series = 7.4V nominal / 8.4V full) or 6× AA holders delivering high current cleanly.',
    purpose: 'Supplies steady amperage for geared DC motors, servo peaks, and onboard regulators.',
    workingPrinciple: 'Series cells add voltages together while preserving mAh capacity to overcome L298N voltage drops.',
    pins: [
      { pin: 'Red Lead', name: 'Pack Positive (+)', direction: 'Power', function: 'Route through main ON/OFF switch first' },
      { pin: 'Black Lead', name: 'Pack Negative (−)', direction: 'Power', function: 'Common GND bus' },
    ],
    specs: [
      { label: '2S Li-ion Voltage', value: '7.4V nominal (8.4V max)' },
      { label: 'Typical Capacity', value: '2000 – 2600 mAh' },
      { label: 'Why skip 9V PP3?', value: 'Low current limit causes brown-outs' },
    ],
    applications: ['All mobile robots', 'Field IoT rovers'],
    connectionNote: 'Never short-circuit lithium-ion cells or charge them without a dedicated balanced Li-ion charger.',
    wiringPairs: [
      { from: 'Pack (+)', to: 'Switch → L298N 12V', wireColor: '#EF4444', note: 'Main switched power' },
    ],
    exampleCode: `// Measure battery safely using a 100k / 33k resistor divider on A2
float raw = analogRead(A2) * (5.0 / 1023.0);
float vBatt = raw * ((100.0 + 33.0) / 33.0);`,
    codeNote: 'Never wire a 7.4V+ battery directly into an analog input pin.',
  },
  {
    id: 'voltage-regulators',
    name: 'Voltage Regulator (LM7805 / Buck)',
    shortName: 'Voltage Regulators',
    category: 'Power Supply',
    voltage: '7–24V In → 5V Out',
    summary: 'Steps higher battery voltage down to steady, safe 5V for logic and servos.',
    svgKind: 'regulator',
    introduction: 'A clean regulated 5V rail keeps sensitive microcontrollers and sensors happy while batteries discharge.',
    definition: 'A linear (LM7805) or switching step-down (LM2596 buck) converter holding output voltage constant despite input fluctuations.',
    purpose: 'Prevents over-voltage burnout and delivers dedicated current for multi-servo arms.',
    workingPrinciple: 'Linear regulators burn excess voltage as heat; switching buck converters pulse efficiently (>85%) with minimal heat.',
    pins: [
      { pin: 'Pin 1 / IN+', name: 'Input Voltage', direction: 'Power', function: '7V–24V DC battery source' },
      { pin: 'Pin 2 / GND', name: 'Ground', direction: 'Power', function: 'Shared ground' },
      { pin: 'Pin 3 / OUT+', name: 'Regulated Out', direction: 'Power', function: 'Steady 5.0V DC' },
    ],
    specs: [
      { label: 'LM7805 Max Current', value: '1A (with heatsink)' },
      { label: 'Buck Module Efficiency', value: '85% – 92%' },
    ],
    applications: ['4-DOF robotic arm servo rail', 'ESP32 power stage'],
    connectionNote: 'Always measure buck converter output with a multimeter before connecting your microcontroller.',
    wiringPairs: [
      { from: 'OUT 5V', to: 'Servo Red Rail', wireColor: '#F97316', note: 'Clean dedicated 5V servo feed' },
    ],
    exampleCode: `// Hardware device: no firmware code required`,
    codeNote: 'Verify 5.0V output on a multimeter prior to powering loads.',
  },
  {
    id: 'power-adapters',
    name: 'DC Power Adapter (9V / 12V)',
    shortName: 'Power Adapters',
    category: 'Power Supply',
    voltage: '9V or 12V DC (2A)',
    summary: 'Wall-powered bench supply for testing stationary robotic arms and Arduino setups.',
    svgKind: 'adapter',
    introduction: 'Save batteries during long coding and servo calibration sessions using a reliable regulated wall adapter.',
    definition: 'An AC-to-DC switching supply delivering steady center-positive barrel jack voltage.',
    purpose: 'Provides uninterrupted current while developing arms, IoT stations, and bench circuits.',
    workingPrinciple: 'Internally rectifies and isolates mains AC into clean low-voltage DC safe for classroom labs.',
    pins: [
      { pin: 'Center Pin', name: 'Positive (+)', direction: 'Power', function: 'Inner tip positive' },
      { pin: 'Outer Sleeve', name: 'Negative (−)', direction: 'Power', function: 'GND sleeve' },
    ],
    specs: [
      { label: 'Plug Size', value: '5.5 × 2.1 mm center-positive' },
      { label: 'Recommended Rating', value: '9V 1–2A (Uno) or 5V 3A (Arms)' },
    ],
    applications: ['Robotic arm bench testing', 'IoT base stations'],
    connectionNote: 'Check center-positive polarity symbol on the adapter label before plugging into any board.',
    wiringPairs: [
      { from: 'Barrel Jack', to: 'Arduino DC Port', wireColor: '#1E293B', note: '7–12V regulated recommended' },
    ],
    exampleCode: `// Hardware supply: unplug USB when switching power rails cleanly`,
    codeNote: 'Uno automatically chooses DC jack over USB when voltage > 6.6V.',
  },

  // OTHER COMPONENTS (7)
  {
    id: 'breadboard',
    name: 'Solderless Breadboard',
    shortName: 'Breadboard',
    category: 'Other Components',
    voltage: 'Low-Voltage Prototyping',
    summary: 'Reusable grid connecting sensors, LEDs, and resistors without solder.',
    svgKind: 'breadboard',
    introduction: 'Every student prototype begins on a solderless breadboard before moving to permanent wiring.',
    definition: 'A perforated plastic base lined underneath with spring-clip copper rows arranged in power buses and 5-hole terminal columns.',
    purpose: 'Distributes 5V, GND, and signal junctions neatly for fast testing and edits.',
    workingPrinciple: 'Outer red/blue rails run lengthwise; inner groups of 5 holes join vertically across each side of the center trench.',
    pins: [
      { pin: 'Red (+)', name: 'Power Bus', direction: 'Power', function: '5V supply rail' },
      { pin: 'Blue (−)', name: 'Ground Bus', direction: 'Power', function: 'Common GND rail' },
    ],
    specs: [
      { label: 'Common Sizes', value: '170 (Mini) / 400 (Half) / 830 (Full)' },
      { label: 'Pin Pitch', value: '2.54 mm (0.1 inch)' },
    ],
    applications: ['Circuit prototyping', 'Sensor power distribution on rovers'],
    connectionNote: 'Avoid running high motor current (>1A) through thin breadboard spring strips.',
    wiringPairs: [
      { from: 'Uno 5V / GND', to: 'Outer Power Rails', wireColor: '#EF4444', note: 'Feeds all mounted sensors' },
    ],
    exampleCode: `// Passive prototyping base — no firmware required`,
    codeNote: 'Test rail continuity on 830-point boards if rows appear dead past hole 30.',
  },
  {
    id: 'jumper-wires',
    name: 'DuPont Jumper Wires',
    shortName: 'Jumper Wires',
    category: 'Other Components',
    voltage: 'Signal / Low Current',
    summary: 'Color-coded M-M, M-F, and F-F cables linking boards, sensors, and breadboards.',
    svgKind: 'jumpers',
    introduction: 'Keeping all three connector genders on hand lets you wire any module cleanly in seconds.',
    definition: 'Flexible insulated 2.54 mm pitch wires crimped with male pins or female sockets.',
    purpose: 'Connects Arduino female headers directly to sensor male pins (M-F) or breadboards (M-M).',
    workingPrinciple: 'Provides removable, color-coded conductive links for rapid experimentation and repair.',
    pins: [
      { pin: 'M–M', name: 'Male to Male', direction: 'Link', function: 'Uno headers ↔ Breadboard' },
      { pin: 'M–F', name: 'Male to Female', direction: 'Link', function: 'Uno headers ↔ HC-SR04 / IR pins' },
      { pin: 'F–F', name: 'Female to Female', direction: 'Link', function: 'Sensor pins ↔ L298N header pins' },
    ],
    specs: [
      { label: 'Standard Pitch', value: '2.54 mm' },
      { label: 'Length', value: '10 cm / 20 cm' },
    ],
    applications: ['Every student robot build'],
    connectionNote: 'Never use thin DuPont jumpers for main battery-to-L298N high-current feeds if heavy stranded wire is available.',
    wiringPairs: [
      { from: 'Color Code', to: 'Red=5V, Black=GND', wireColor: '#EF4444', note: 'Keep signal hues consistent' },
    ],
    exampleCode: `// Passive interconnects — always check pin seating after movement`,
    codeNote: 'Gently tug wires to confirm loose pins are not hiding faults.',
  },
  {
    id: 'resistors',
    name: 'Carbon/Metal Film Resistors',
    shortName: 'Resistors',
    category: 'Other Components',
    voltage: '¼ Watt Standard',
    summary: 'Limits current, builds voltage dividers, and pulls floating pins to clean logic levels.',
    svgKind: 'resistor',
    introduction: 'Resistors are the unsung guardians protecting delicate LEDs and 3.3V pins from overload.',
    definition: 'Passive two-terminal components opposing current flow according to Ohm’s Law (V = I × R).',
    purpose: 'Protects LEDs (220–330Ω), creates pull-downs (10kΩ), and scales 5V signals down to 3.3V (1kΩ + 2kΩ).',
    workingPrinciple: 'Converts excess electrical energy safely into tiny amounts of dissipated heat.',
    pins: [{ pin: 'Non-polarized', name: 'Lead 1 / Lead 2', direction: 'Passive', function: 'Can be wired in either direction' }],
    specs: [
      { label: 'Starter Values', value: '220Ω, 1kΩ, 2kΩ, 10kΩ' },
      { label: 'Power Rating', value: '0.25 W' },
    ],
    applications: ['LED protection', 'HC-05 / ESP32 voltage dividers', 'Sensor pull-ups'],
    connectionNote: 'Read color bands or verify exact resistance with a digital multimeter before inserting.',
    wiringPairs: [
      { from: 'Arduino Pin', to: '220Ω → LED (+)', wireColor: '#F59E0B', note: 'Current limiter' },
    ],
    exampleCode: `// Voltage divider math: Vout = Vin * R2 / (R1 + R2)
// 5V * 2k / (1k + 2k) = 3.33V safe for ESP32 / HC-05 RX`,
    codeNote: 'Keep handy for safe mixed 5V/3.3V robotics builds.',
  },
  {
    id: 'leds',
    name: 'Light-Emitting Diodes (5 mm LED)',
    shortName: 'LEDs',
    category: 'Other Components',
    voltage: '1.8V – 3.3V Forward Drop',
    summary: 'Instant visual indicators for power, sensor triggers, and robot operating states.',
    svgKind: 'led',
    introduction: 'LEDs turn invisible software states into immediate visual debugging signals right on the chassis.',
    definition: 'A polarized semiconductor diode emitting visible light when forward biased through a current-limiting resistor.',
    purpose: 'Signals obstacle alerts, flame detection, Bluetooth pairing, or battery warnings.',
    workingPrinciple: 'Long leg (Anode +) connects toward higher voltage through a resistor; short leg / flat edge (Cathode −) connects to GND.',
    pins: [
      { pin: 'Long Leg', name: 'Anode (+)', direction: 'Input', function: 'Via 220Ω resistor to output pin' },
      { pin: 'Short Leg', name: 'Cathode (−)', direction: 'Ground', function: 'Flat side of rim → GND' },
    ],
    specs: [
      { label: 'Safe Current', value: '10 – 15 mA' },
      { label: 'Red / Green Drop', value: '≈ 2.0V / 2.2V' },
    ],
    applications: ['Robot headlights', 'Status indicators', 'Hazard strobes'],
    connectionNote: 'Always place a 220Ω–330Ω resistor in series with 5V pins.',
    wiringPairs: [
      { from: 'D13 → 220Ω', to: 'Anode (+)', wireColor: '#10B981', note: 'Series resistor required' },
    ],
    exampleCode: `pinMode(13, OUTPUT);
digitalWrite(13, HIGH);`,
    codeNote: 'Great first hardware debug tool on every project.',
  },
  {
    id: 'switches',
    name: 'Rocker & Tactile Switches',
    shortName: 'Switches',
    category: 'Other Components',
    voltage: 'Up to 12V DC / 3A+',
    summary: 'Clean mechanical control to cut battery power safely or trigger modes.',
    svgKind: 'switch',
    introduction: 'Never rely on unplugging battery wires mid-run when a robot starts heading for the edge of a table!',
    definition: 'A mechanical contact switch opening or closing a circuit path with a single flick or press.',
    purpose: 'Provides an accessible emergency main power cut-off and start/mode buttons.',
    workingPrinciple: 'Bridges internal metal contacts when toggled ON; separates them cleanly when OFF.',
    pins: [
      { pin: 'Terminal 1', name: 'Battery (+)', direction: 'Input', function: 'From battery pack red lead' },
      { pin: 'Terminal 2', name: 'Switched (+)', direction: 'Output', function: 'To L298N / regulator input' },
    ],
    specs: [
      { label: 'Main Power Type', value: 'SPST Rocker Switch' },
      { label: 'Input Button Type', value: 'Momentary Tactile (INPUT_PULLUP)' },
    ],
    applications: ['Emergency power cut-off', 'Start/calibration button'],
    connectionNote: 'Place the main switch on the positive (+) battery wire close to the pack.',
    wiringPairs: [
      { from: 'Battery (+)', to: 'Switch → L298N 12V', wireColor: '#EF4444', note: 'Cuts power instantly' },
    ],
    exampleCode: `pinMode(2, INPUT_PULLUP);
bool pressed = digitalRead(2) == LOW;`,
    codeNote: 'Use internal pull-up resistors for clean momentary button reads.',
  },
  {
    id: 'wheels',
    name: 'Robot Wheels & Caster',
    shortName: 'Wheels',
    category: 'Other Components',
    voltage: 'Mechanical',
    summary: '65 mm high-grip rubber tires paired with a low-friction front swivel caster.',
    svgKind: 'wheel',
    introduction: 'Proper wheel traction transforms wobbly motor shafts into crisp, repeatable turns.',
    definition: 'D-shaft rubber-tread drive wheels paired with a passive 360° metal/ball caster wheel.',
    purpose: 'Transfers rotational torque into smooth linear travel and zero-radius differential pivots.',
    workingPrinciple: 'Rubber tread maximizes floor grip; identical diameters ensure straight cruising.',
    pins: [{ pin: 'D-Bore Hub', name: 'Motor Fit', direction: 'Mech', function: 'Slides snugly onto BO motor shaft' }],
    specs: [
      { label: 'Diameter', value: '65 mm typical' },
      { label: 'Tire Width', value: '26 mm rubber tread' },
    ],
    applications: ['2WD and 4WD mobile robots'],
    connectionNote: 'Ensure wheels sit completely straight without rubbing the acrylic chassis edge.',
    wiringPairs: [{ from: 'Circumference', to: '≈ 20.4 cm / rev', wireColor: '#6D28D9', note: 'Use for odometry math' }],
    exampleCode: `// Distance per revolution = PI * 0.065m ≈ 0.204m`,
    codeNote: 'Measure exact tire diameter with a ruler for accurate odometry.',
  },
  {
    id: 'robot-chassis',
    name: '2WD / 4WD Robot Chassis',
    shortName: 'Robot Chassis',
    category: 'Other Components',
    voltage: 'Mechanical',
    summary: 'Rigid acrylic or aluminum deck organizing motors, boards, sensors, and battery.',
    svgKind: 'chassis',
    introduction: 'A balanced structural frame keeps weight centered over drive wheels and wires tidy.',
    definition: 'Pre-drilled acrylic or anodized metal deck plate with brass standoffs and BO motor brackets.',
    purpose: 'Secures all electronics against vibration, drops, and accidental cable snags.',
    workingPrinciple: 'Places heavy battery packs low and centered between drive wheels to prevent tipping.',
    pins: [{ pin: 'Mounting Grid', name: 'M3 Holes', direction: 'Mech', function: 'Standoffs for Uno, L298N, and breadboard' }],
    specs: [
      { label: 'Thickness', value: '3 mm acrylic / 2 mm aluminum' },
      { label: 'Hardware', value: 'M3 screws, nuts, brass standoffs' },
    ],
    applications: ['Mobile wheeled rovers', 'Line followers', 'Firefighters'],
    connectionNote: 'Peel protective brown paper carefully and use brass standoffs under every PCB so solder joints never touch metal.',
    wiringPairs: [{ from: 'Bottom Deck', to: 'Motors & Battery', wireColor: '#64748B', note: 'Low center of gravity' }],
    exampleCode: `// Always insulate metal chassis frames with nylon/brass standoffs`,
    codeNote: 'Keep the front bumper clear for ultrasonic/IR sensor sightlines.',
  },
];

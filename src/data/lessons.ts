import { LessonItem } from '../types';

export const LESSONS: LessonItem[] = [
  // BEGINNER (6)
  {
    id: 'intro-to-robotics',
    order: 1,
    level: 'Beginner',
    durationMinutes: 12,
    title: 'Introduction to Robotics',
    summary: 'Discover how mechanics, electronics, and code unite to create intelligent machines.',
    definition:
      'Robotics is an interdisciplinary branch of engineering and science that combines mechanical design, electrical circuits, sensor perception, and computer programming to build machines that interact with the physical world.',
    simpleExplanation:
      'Think of a robot like a living organism made from engineering parts. Its chassis is the skeleton, motors act like muscles, sensors work as eyes and ears, and the microcontroller serves as the brain deciding what to do next.',
    whyUsed: [
      'Automates repetitive or high-precision tasks in factories and labs.',
      'Operates safely in hazardous environments such as fires or deep oceans.',
      'Teaches systems thinking across physics, coding, and electronics.',
    ],
    howItWorks: [
      'SENSE: Sensors measure light, distance, heat, tilt, or user commands.',
      'THINK: A microcontroller processes signals using your written program.',
      'ACT: Motor drivers and actuators convert logic decisions into physical movement.',
    ],
    practicalExample: {
      title: 'Autonomous Vacuum Cleaner',
      description:
        'Uses front ultrasonic/infrared cliff sensors to detect stairs and walls, calculates turn angles inside its controller, and drives two independent wheels around furniture.',
      formulaOrSpec: 'Core Loop: Sense → Process → Act → Repeat',
    },
    diagramType: 'sense-think-act',
    quiz: [
      {
        question: 'Which subsystem acts as the “eyes and ears” of a robot?',
        options: ['Motor Driver', 'Sensors', 'Battery Pack', 'Chassis'],
        correctIndex: 1,
        explanation: 'Sensors capture physical measurements such as distance, light, or temperature for the controller.',
      },
      {
        question: 'What is the continuous operating cycle used by almost all robots?',
        options: ['Charge → Sleep → Reset', 'Sense → Think → Act', 'Print → Cut → Weld', 'Compile → Delete → Reboot'],
        correctIndex: 1,
        explanation: 'Robots repeatedly read sensors, run control logic, and command actuators.',
      },
    ],
  },
  {
    id: 'what-is-a-robot',
    order: 2,
    level: 'Beginner',
    durationMinutes: 10,
    title: 'What is a Robot?',
    summary: 'Learn the exact traits that distinguish a true robot from an ordinary appliance.',
    definition:
      'A robot is a programmable, physical machine capable of sensing its surroundings, executing conditional logic, and performing physical actions autonomously or semi-autonomously.',
    simpleExplanation:
      'A standard electric fan spins whenever you flip a switch—it cannot sense the room or adjust itself. A smart thermostat fan that measures temperature and changes speed on its own crosses into robotics behavior.',
    whyUsed: [
      'Clarifies design requirements before selecting microcontrollers or sensors.',
      'Helps separate mechanical toys from genuine feedback-controlled systems.',
      'Establishes the three essential pillars: perception, computation, and actuation.',
    ],
    howItWorks: [
      'Accepts input from external sensors or remote commands.',
      'Evaluates sensor values against thresholds or algorithms in firmware.',
      'Produces controlled motion, light, sound, or manipulation using feedback.',
    ],
    practicalExample: {
      title: 'Smart Motion-Sensing Dustbin',
      description:
        'An ultrasonic sensor detects a hand within 20 cm, the microcontroller triggers a servo motor to raise the lid, waits 3 seconds, and closes automatically.',
      formulaOrSpec: 'Threshold trigger: distance < 20 cm → servo.write(90)',
    },
    diagramType: 'sense-think-act',
    quiz: [
      {
        question: 'Which trait separates a robot from a simple battery-powered toy car?',
        options: ['Having rubber wheels', 'Programmable sensing and feedback', 'Using a plastic frame', 'Having an ON/OFF switch'],
        correctIndex: 1,
        explanation: 'A true robot senses its environment and responds according to programmable logic.',
      },
      {
        question: 'Which component provides physical actuation in a robotic arm?',
        options: ['Resistor', 'Breadboard', 'Servo Motor', 'Jumper Wire'],
        correctIndex: 2,
        explanation: 'Servo motors convert electrical control pulses into precise angular movement.',
      },
    ],
  },
  {
    id: 'types-of-robots',
    order: 3,
    level: 'Beginner',
    durationMinutes: 14,
    title: 'Types of Robots',
    summary: 'Explore wheeled rovers, articulated arms, aerial drones, and service robots.',
    definition:
      'Robots are classified by their locomotion mechanism, workspace geometry, and mission domain—including mobile wheeled robots, articulated manipulators, legged robots, aerial UAVs, and aquatic ROVs.',
    simpleExplanation:
      'Just as engineers pick bicycles for streets and boats for lakes, robotics engineers choose chassis shapes to match the job. Wheeled bots excel indoors, while multi-joint arms dominate assembly benches.',
    whyUsed: [
      'Guides mechanical chassis selection for student and industrial builds.',
      'Balances power consumption, payload weight, and terrain capability.',
      'Reduces build complexity by starting with proven locomotion platforms.',
    ],
    howItWorks: [
      'Mobile Robots: Use differential drive (2 wheels + caster), 4WD, or tracks.',
      'Manipulators: Chain rotational joints (DOF) to position a gripper precisely.',
      'Autonomous Systems: Combine navigation sensors with onboard path planning.',
    ],
    practicalExample: {
      title: 'Differential Drive Rover vs 4-DOF Arm',
      description:
        'A 2WD rover steers by spinning left and right wheels at different speeds. A 4-DOF arm uses four stacked servo joints: base yaw, shoulder pitch, elbow pitch, and gripper claw.',
      formulaOrSpec: 'DOF = Degrees of Freedom (independent axes of motion)',
    },
    diagramType: 'kinematics-arm',
    quiz: [
      {
        question: 'What does “DOF” stand for in robotic arm specifications?',
        options: ['Data Output Frequency', 'Degrees of Freedom', 'Digital Operating Force', 'Drive Orientation Factor'],
        correctIndex: 1,
        explanation: 'Degrees of Freedom counts the independent movable joints or axes in a mechanism.',
      },
      {
        question: 'How does a 2-wheel differential drive robot turn left?',
        options: ['Left wheel spins faster forward', 'Right wheel spins faster than the left wheel', 'Both wheels stop', 'Front caster steers electrically'],
        correctIndex: 1,
        explanation: 'Driving the right wheel faster (or reversing the left wheel) pivots the chassis counterclockwise to the left.',
      },
    ],
  },
  {
    id: 'basic-electronics',
    order: 4,
    level: 'Beginner',
    durationMinutes: 15,
    title: 'Basic Electronics',
    summary: 'Master closed circuits, polarity, ground reference, and safe prototyping habits.',
    definition:
      'Electronics governs the controlled flow of electric charge through conductors, semiconductors, and loads along closed loops called circuits.',
    simpleExplanation:
      'Imagine water flowing through a circular pipe pushed by a pump. The battery is the pump, wires are pipes, LEDs or motors are water wheels, and current only flows when the loop is completely closed.',
    whyUsed: [
      'Prevents burnt microcontrollers, reversed LEDs, and short circuits.',
      'Ensures every sensor and motor shares a proper common ground (GND).',
      'Builds intuition for diagnosing wiring mistakes with a multimeter.',
    ],
    howItWorks: [
      'Current leaves the positive terminal (+), travels through components, and returns to ground (GND).',
      'Polarized components (LEDs, diodes, electrolytic capacitors) must face the correct direction.',
      'Resistors limit current so delicate parts like LEDs do not overheat.',
    ],
    practicalExample: {
      title: 'Safe LED Circuit on a 5V Pin',
      description:
        'Always place a 220 Ω resistor in series with a standard 5 mm red LED connected to an Arduino 5V output to hold current near a safe 13 mA.',
      formulaOrSpec: 'I = (5V - 2V) / 220Ω ≈ 13.6 mA',
    },
    diagramType: 'breadboard-rails',
    quiz: [
      {
        question: 'Why is a series resistor connected to an LED powered by a 5V Arduino pin?',
        options: ['To make the LED blink faster', 'To limit current and protect the LED', 'To convert DC to AC', 'To boost the battery voltage'],
        correctIndex: 1,
        explanation: 'Without a resistor, excessive current flows through the LED and damages either the LED or microcontroller pin.',
      },
      {
        question: 'When connecting two separate power supplies (e.g., 5V USB and 9V motor battery), what must they share?',
        options: ['Their positive terminals', 'A common Ground (GND) wire', 'An identical resistor', 'The same switch button'],
        correctIndex: 1,
        explanation: 'A common GND gives control signals from the microcontroller a shared voltage reference.',
      },
    ],
  },
  {
    id: 'voltage-current-resistance',
    order: 5,
    level: 'Beginner',
    durationMinutes: 16,
    title: 'Voltage, Current and Resistance',
    summary: 'Apply Ohm’s Law to size resistors, check battery loads, and protect circuits.',
    definition:
      'Voltage (V) is electrical pressure driving charge, Current (I) is the rate of charge flow measured in amperes, and Resistance (R) opposes current flow measured in ohms (Ω).',
    simpleExplanation:
      'In a water hose, voltage is water pressure, current is how fast water pours out, and resistance is a pinch in the hose. Raise pressure or widen the hose, and flow increases.',
    whyUsed: [
      'Calculates safe current-limiting resistors for LEDs and sensors.',
      'Estimates battery runtime based on total robot current draw.',
      'Explains why stalling a DC motor spikes current and heats drivers.',
    ],
    howItWorks: [
      'Ohm’s Law links the three quantities directly: V = I × R.',
      'Power consumed as heat or work is P = V × I (measured in Watts).',
      'Series resistors add up (R1 + R2); parallel paths share voltage and split current.',
    ],
    practicalExample: {
      title: 'Choosing a Resistor for a 5V Indicator LED',
      description:
        'A red LED drops about 2.0V and likes ~15 mA (0.015 A). Subtract LED voltage from supply voltage (5V − 2V = 3V), then divide by 0.015 A to get 200 Ω (use standard 220 Ω).',
      formulaOrSpec: 'V = I × R   |   R = (5V − 2V) / 0.015A = 200Ω',
    },
    diagramType: 'ohms-law',
    quiz: [
      {
        question: 'Using Ohm’s Law, if a 12V battery powers a 6Ω load, what is the current?',
        options: ['0.5 A', '2 A', '18 A', '72 A'],
        correctIndex: 1,
        explanation: 'I = V / R = 12V / 6Ω = 2 A.',
      },
      {
        question: 'What unit is electrical resistance measured in?',
        options: ['Watts (W)', 'Volts (V)', 'Ohms (Ω)', 'Hertz (Hz)'],
        correctIndex: 2,
        explanation: 'Resistance is measured in Ohms (Ω).',
      },
    ],
  },
  {
    id: 'intro-to-arduino',
    order: 6,
    level: 'Beginner',
    durationMinutes: 15,
    title: 'Introduction to Arduino',
    summary: 'Tour the Arduino Uno board, pin headers, power rails, and sketch lifecycle.',
    definition:
      'Arduino is an open-source electronics platform pairing easy-to-wire microcontroller boards (like the ATmega328P-based Uno) with a beginner-friendly C++ programming environment.',
    simpleExplanation:
      'Think of the Arduino Uno as a tiny, durable computer without a screen or keyboard. You write instructions on your laptop, send them over USB, and the board runs them forever on battery power.',
    whyUsed: [
      '5V tolerant pins simplify wiring to standard hobby sensors and drivers.',
      'Massive ecosystem of libraries for ultrasonic sensors, servos, and LCDs.',
      'Built-in USB programmer eliminates extra flashing hardware.',
    ],
    howItWorks: [
      'Digital Pins (D0–D13) read or output HIGH (5V) or LOW (0V); ~ pins support PWM.',
      'Analog Pins (A0–A5) measure continuous voltages from 0V to 5V as numbers 0–1023.',
      'Every sketch runs setup() once at startup, then repeats loop() indefinitely.',
    ],
    practicalExample: {
      title: 'Onboard Pin 13 Blink Check',
      description:
        'Before wiring any external motors, upload a blink sketch targeting LED_BUILTIN (pin 13) to confirm USB driver communication and board health.',
      formulaOrSpec: '14 Digital Pins (6 PWM) · 6 Analog Inputs · 16 MHz Clock',
    },
    diagramType: 'arduino-anatomy',
    quiz: [
      {
        question: 'Which Arduino function runs repeatedly as long as the board has power?',
        options: ['start()', 'loop()', 'setup()', 'mainTask()'],
        correctIndex: 1,
        explanation: 'setup() runs once after power-up or reset, then loop() executes continuously.',
      },
      {
        question: 'How many digital output values can a standard analogRead() return on an Arduino Uno (10-bit ADC)?',
        options: ['0 to 255', '0 to 1023', '0 to 5', '0 to 4095'],
        correctIndex: 1,
        explanation: 'The ATmega328P has a 10-bit analog-to-digital converter producing 1024 steps (0 to 1023).',
      },
    ],
  },

  // INTERMEDIATE (6)
  {
    id: 'sensors-and-working',
    order: 7,
    level: 'Intermediate',
    durationMinutes: 16,
    title: 'Sensors and Their Working',
    summary: 'Compare digital, analog, and timed-pulse sensors for reliable perception.',
    definition:
      'A sensor is a transducer that converts a physical quantity—distance, infrared reflection, gas concentration, or temperature—into a measurable electrical signal.',
    simpleExplanation:
      'Some sensors act like light switches giving a simple YES/NO (digital). Others act like volume knobs providing a smooth scale of readings (analog). Pulse sensors like HC-SR04 measure echo timing.',
    whyUsed: [
      'Enables obstacle avoidance, line tracking, and hazard detection.',
      'Replaces blind timer-based motion with responsive real-world feedback.',
      'Allows calibration to ambient light, room temperature, or floor contrast.',
    ],
    howItWorks: [
      'Trigger the sensor emitter (such as ultrasonic burst or IR LED).',
      'Read the returning echo pulse, voltage divider level, or digital comparator output.',
      'Convert raw readings into meaningful units (cm, °C, %) and apply noise filtering.',
    ],
    practicalExample: {
      title: 'Ultrasonic Distance Conversion',
      description:
        'Sound travels ~0.0343 cm/µs in air. Because the pulse travels to the wall and back, divide round-trip duration by 2 to get obstacle distance in centimeters.',
      formulaOrSpec: 'distanceCm = (durationUs × 0.0343) / 2',
    },
    diagramType: 'ultrasonic-echo',
    quiz: [
      {
        question: 'Why do we divide the ultrasonic pulse echo time by 2 when computing distance?',
        options: ['To convert meters to centimeters', 'The sound wave travels to the target and back', 'Arduino runs twice as fast', 'To cancel gravity'],
        correctIndex: 1,
        explanation: 'The measured echo pulse represents the full round trip from emitter to obstacle and back to receiver.',
      },
      {
        question: 'Which sensor outputs a clean digital pulse proportional to obstacle reflection at short range (2–10 cm)?',
        options: ['DC Motor', 'IR Obstacle Module', 'L298N Driver', 'Voltage Regulator'],
        correctIndex: 1,
        explanation: 'IR line/obstacle modules use a comparator (often LM393) to output HIGH or LOW against a potentiometer threshold.',
      },
    ],
  },
  {
    id: 'motors-and-drivers',
    order: 8,
    level: 'Intermediate',
    durationMinutes: 18,
    title: 'Motors and Motor Drivers',
    summary: 'Drive DC, servo, and stepper motors safely using H-bridge drivers like L298N.',
    definition:
      'Motor drivers are high-current switching circuits—typically containing H-bridges—that let low-current microcontroller pins control motor speed and direction using an external battery.',
    simpleExplanation:
      'An Arduino pin can only supply about 20–40 mA, barely enough for two LEDs. A DC motor demands 300–1,000+ mA! The motor driver acts like a heavy-duty electronic relay controlled by tiny signals.',
    whyUsed: [
      'Prevents instant damage to microcontroller I/O pins from high current and voltage spikes.',
      'Reverses motor polarity electronically to move forward and backward.',
      'Enables smooth speed control via Pulse Width Modulation (PWM).',
    ],
    howItWorks: [
      'An H-Bridge arranges four switches around a motor so diagonal pairs reverse current direction.',
      'Setting IN1 = HIGH, IN2 = LOW spins forward; IN1 = LOW, IN2 = HIGH spins reverse.',
      'Applying a PWM signal (0–255) to ENA adjusts average motor power and wheel speed.',
    ],
    practicalExample: {
      title: 'PWM Speed Control on L298N',
      description:
        'Remove the black ENA jumper cap on an L298N module and wire ENA to Arduino PWM pin 5. Calling analogWrite(5, 180) runs the wheel at ~70% duty cycle.',
      formulaOrSpec: 'Duty Cycle % = (PWM Value / 255) × 100',
    },
    diagramType: 'h-bridge',
    quiz: [
      {
        question: 'Why must you NEVER wire a DC geared motor directly to an Arduino digital pin?',
        options: ['Arduino pins lack color coding', 'Motors draw far more current than Arduino pins can safely supply', 'Motors only work with AC power', 'It disables the USB port permanently'],
        correctIndex: 1,
        explanation: 'Microcontroller pins max out around 20–40 mA, whereas motors draw hundreds of milliamps plus inductive flyback spikes.',
      },
      {
        question: 'What happens in an H-bridge if you swap IN1 and IN2 logic states (HIGH/LOW → LOW/HIGH)?',
        options: ['The motor doubles its voltage', 'The motor reverses spin direction', 'The Arduino resets', 'Nothing changes'],
        correctIndex: 1,
        explanation: 'Switching the active diagonal pair in the H-bridge reverses current flow through the motor coils.',
      },
    ],
  },
  {
    id: 'microcontrollers',
    order: 9,
    level: 'Intermediate',
    durationMinutes: 14,
    title: 'Microcontrollers',
    summary: 'Choose wisely between Arduino Uno, Nano, ESP32, and Raspberry Pi.',
    definition:
      'A microcontroller unit (MCU) integrates a processor core, flash program memory, RAM, and programmable I/O peripherals onto a single low-power chip designed for real-time hardware control.',
    simpleExplanation:
      'Use an Arduino when you want simple, rock-solid wiring and 5V sensors. Upgrade to an ESP32 for built-in Wi-Fi/Bluetooth, or pair a Raspberry Pi when you need cameras and heavy computer vision.',
    whyUsed: [
      'Matches compute cost, voltage level (3.3V vs 5V), and wireless radios to the project.',
      'Keeps robots compact and battery-efficient for longer runtimes.',
      'Supports real-time deterministic control loops without operating system lag.',
    ],
    howItWorks: [
      'Arduino Uno/Nano: 5V logic, ATmega328P, ideal for starter cars and sensors.',
      'ESP32: 3.3V logic, dual-core 240 MHz, built-in Wi-Fi and Bluetooth LE.',
      'Raspberry Pi: Full Linux single-board computer suited for cameras, ROS, and web servers.',
    ],
    practicalExample: {
      title: 'Choosing the Right Board for an IoT Bot',
      description:
        'Instead of adding an external HC-05 Bluetooth module to an Uno, switch to an ESP32 to get Wi-Fi web control, Bluetooth, and higher PWM resolution on one compact board.',
      formulaOrSpec: 'Caution: Never feed 5V directly into 3.3V ESP32 GPIO pins',
    },
    diagramType: 'arduino-anatomy',
    quiz: [
      {
        question: 'Which controller includes built-in Wi-Fi and Bluetooth on a compact 3.3V chip?',
        options: ['Arduino Uno', 'ATmega328P DIP', 'ESP32', 'L298N'],
        correctIndex: 2,
        explanation: 'The ESP32 integrates dual-mode Bluetooth and 2.4 GHz Wi-Fi natively.',
      },
      {
        question: 'What logic voltage do ESP32 and Raspberry Pi GPIO pins operate at?',
        options: ['12V', '5V', '3.3V', '9V'],
        correctIndex: 2,
        explanation: 'Both ESP32 and Raspberry Pi use 3.3V logic and require voltage dividers or level shifters for 5V signals.',
      },
    ],
  },
  {
    id: 'breadboard-connections',
    order: 10,
    level: 'Intermediate',
    durationMinutes: 12,
    title: 'Breadboard Connections',
    summary: 'Read internal metal bus strips so your prototype circuits work on the first try.',
    definition:
      'A solderless breadboard contains hidden spring-metal clip strips arranged into long horizontal power rails (+ / −) and short vertical 5-pin terminal rows separated by a center trench.',
    simpleExplanation:
      'The center groove separates the top half from the bottom half so IC chips never short out their opposite legs. Every 5 holes in a column share one hidden copper clip.',
    whyUsed: [
      'Allows rapid circuit testing and swaps without soldering iron heat.',
      'Organizes 5V and GND distribution cleanly across multiple sensors.',
      'Makes troubleshooting fast and visual during lab sessions.',
    ],
    howItWorks: [
      'Power rails run lengthwise along the red (+) and blue/black (−) outer stripes.',
      'Inner rows (a–e and f–j) connect groups of 5 holes vertically, breaking at the center ravine.',
      'Place IC chips and DIP drivers straddling the center ravine so every pin gets its own row.',
    ],
    practicalExample: {
      title: 'Split Power Rail Check',
      description:
        'On full-size 830-point breadboards, the outer power rails sometimes split in half at column 30. Bridge the gap with short jumper wires if sensors at the far end lose power.',
      formulaOrSpec: 'Red stripe = +5V / VCC · Blue stripe = GND (0V)',
    },
    diagramType: 'breadboard-rails',
    quiz: [
      {
        question: 'How are holes inside a standard breadboard’s center ravine (columns a–e) internally connected?',
        options: ['Horizontally across the whole board', 'Vertically in groups of 5 holes per side', 'Completely isolated individually', 'Connected to the USB port'],
        correctIndex: 1,
        explanation: 'Each group of 5 holes on one side of the center trench shares one metal spring clip.',
      },
      {
        question: 'Why should a DIP IC chip be placed across the center trench?',
        options: ['For better airflow', 'So pins on opposite sides do not short together', 'To double its voltage', 'To hold it upside down'],
        correctIndex: 1,
        explanation: 'The trench breaks conductivity between sides a–e and f–j, isolating opposite chip legs.',
      },
    ],
  },
  {
    id: 'circuit-connections',
    order: 11,
    level: 'Intermediate',
    durationMinutes: 14,
    title: 'Circuit Connections',
    summary: 'Follow color-coding, strain relief, and voltage separation best practices.',
    definition:
      'Reliable circuit wiring applies disciplined color standards, separated logic/motor power paths, tight pin seating, and common-ground bonding to eliminate intermittent robot glitches.',
    simpleExplanation:
      'Messy bird’s-nest wiring causes 80% of student robot failures. Always route red for positive power, black/brown for ground, and distinct colors for trigger, echo, and PWM signals.',
    whyUsed: [
      'Prevents Arduino brown-out resets caused by noisy DC motor current spikes.',
      'Cuts debugging time in half during project demonstrations.',
      'Avoids accidental reversed polarity on expensive boards.',
    ],
    howItWorks: [
      'Power the motor driver VMS/12V terminal from a dedicated battery pack (7.4V–9V).',
      'Tie battery GND, motor driver GND, and Arduino GND together at one clean point.',
      'Double-check every connection with power disconnected before flipping the main switch.',
    ],
    practicalExample: {
      title: 'Standard Wire Color Convention',
      description:
        'Red = +5V / V+, Black = GND, Blue/Cyan = Trigger/RX, Green/Yellow = Echo/TX or PWM, Orange = Servo signal.',
      formulaOrSpec: 'Pre-power check: Continuity test between V+ and GND (must NOT beep)',
    },
    diagramType: 'h-bridge',
    quiz: [
      {
        question: 'Why does an Arduino sometimes suddenly reboot when robot motors start spinning?',
        options: ['Wrong USB cable length', 'Motor startup current pulls down the shared power voltage (brown-out)', 'The LED is too bright', 'Loop code ran too fast'],
        correctIndex: 1,
        explanation: 'DC motors draw large inrush currents. Powering them from a separate battery path with common GND stops logic brown-outs.',
      },
      {
        question: 'Which wire color is universally recommended for Ground (0V)?',
        options: ['Red', 'Black or Dark Blue', 'Yellow', 'White'],
        correctIndex: 1,
        explanation: 'Black is the standard convention for Ground (GND) to avoid polarity confusion.',
      },
    ],
  },
  {
    id: 'basic-arduino-programming',
    order: 12,
    level: 'Intermediate',
    durationMinutes: 17,
    title: 'Basic Arduino Programming',
    summary: 'Write clean C++ sketches using constants, pinMode, digitalWrite, PWM, and timing.',
    definition:
      'Arduino sketches use structured C/C++ syntax with built-in hardware functions such as pinMode(), digitalWrite(), digitalRead(), analogRead(), analogWrite(), and Serial.print().',
    simpleExplanation:
      'Write pin assignments as named constants at the top of your file (e.g., const int TRIG_PIN = 9;). That way your code reads like plain English and stays easy to update if you move a wire.',
    whyUsed: [
      'Turns hardware wiring diagrams into predictable robot behaviors.',
      'Enables live sensor inspection using the Serial Monitor.',
      'Separates logic cleanly into reusable helper functions like moveForward() and stopRobot().',
    ],
    howItWorks: [
      'Declare pin numbers and state variables globally above setup().',
      'Configure INPUT/OUTPUT modes and Serial.begin(9600) inside setup().',
      'Place non-blocking sensor checks and actuator updates inside loop().',
    ],
    practicalExample: {
      title: 'Reusable Motor Helper Functions',
      description:
        'Wrapping digitalWrite calls inside moveForward(), turnRight(), and stopMotors() makes obstacle-avoidance logic concise and readable.',
      formulaOrSpec: 'analogWrite(pin, 0..255)  |  Serial.begin(9600)',
    },
    diagramType: 'pwm-wave',
    quiz: [
      {
        question: 'Which function configures Arduino pin 9 to send voltage signals out to a sensor or LED?',
        options: ['digitalWrite(9, OUTPUT)', 'pinMode(9, OUTPUT)', 'analogRead(9)', 'Serial.write(9)'],
        correctIndex: 1,
        explanation: 'pinMode(pin, mode) sets a pin as INPUT, INPUT_PULLUP, or OUTPUT inside setup().',
      },
      {
        question: 'What is the maximum duty-cycle integer passed to analogWrite() on an Arduino Uno?',
        options: ['100', '255', '1023', '5'],
        correctIndex: 1,
        explanation: 'Uno PWM timers are 8-bit, so analogWrite accepts values from 0 (0%) to 255 (100%).',
      },
    ],
  },

  // ADVANCED (6)
  {
    id: 'robotics-automation',
    order: 13,
    level: 'Advanced',
    durationMinutes: 16,
    title: 'Robotics Automation',
    summary: 'Design state machines and closed-loop feedback routines without fragile delays.',
    definition:
      'Robotics automation replaces manual control with finite state machines (FSM) and closed-loop feedback algorithms that continuously steer behavior toward target goals.',
    simpleExplanation:
      'Instead of freezing your robot with delay(2000), track elapsed time with millis() so the robot keeps scanning sensors even while turning or blinking warning indicators.',
    whyUsed: [
      'Eliminates blind spots caused by blocking delay() calls.',
      'Creates predictable transitions between IDLE, SCAN, AVOID, and STOP states.',
      'Forms the foundation for proportional (P/PID) line following and arm positioning.',
    ],
    howItWorks: [
      'Define clear operating states with an enum.',
      'Evaluate sensor conditions each loop cycle to decide state transitions.',
      'Compute motor error (target − measured) to apply smooth proportional corrections.',
    ],
    practicalExample: {
      title: 'Non-Blocking Emergency Stop',
      description:
        'Using millis() instead of delay(1000) lets a firefighting rover detect a flame spike instantly even mid-turn.',
      formulaOrSpec: 'if (millis() - lastScanMs >= 50) { lastScanMs = millis(); scan(); }',
    },
    diagramType: 'autonomous-loop',
    quiz: [
      {
        question: 'Why should robots avoid long delay() calls inside main sensor loops?',
        options: ['delay() drains the battery faster', 'delay() freezes the microcontroller and blocks sensor checks', 'delay() deletes Serial output', 'delay() reverses motor polarity'],
        correctIndex: 1,
        explanation: 'During delay(), the processor waits idly and ignores urgent sensor events or stop commands.',
      },
      {
        question: 'What does a Finite State Machine (FSM) organize?',
        options: ['PCB copper trace thickness', 'Defined behavioral modes and rules for transitioning between them', 'Battery charging current', 'Screw sizes on the chassis'],
        correctIndex: 1,
        explanation: 'An FSM keeps multi-step autonomy clear by modeling explicit modes like DRIVE, SCAN, TURN, and HALT.',
      },
    ],
  },
  {
    id: 'wireless-communication',
    order: 14,
    level: 'Advanced',
    durationMinutes: 15,
    title: 'Wireless Communication',
    summary: 'Compare UART Bluetooth, Wi-Fi HTTP/WebSockets, RF24, and IR remotes.',
    definition:
      'Wireless robotics communication transfers commands and telemetry over electromagnetic signals—using Bluetooth SPP/BLE, Wi-Fi, 2.4 GHz radio, or infrared—without trailing tether cables.',
    simpleExplanation:
      'Pick Bluetooth for simple phone remote control within 10 meters, Wi-Fi (ESP32) for browser dashboards anywhere on your network, and nRF24L01 radios for low-latency custom joysticks.',
    whyUsed: [
      'Removes tether drag on mobile rovers and drones.',
      'Streams live sensor telemetry (distance, battery, temperature) to dashboards.',
      'Supports emergency remote stop override during testing.',
    ],
    howItWorks: [
      'Sender encodes a compact command packet (e.g., single char "F", "B", "L", "R", "S").',
      'Receiver checks Serial/Wi-Fi buffer, validates the packet, and updates motor state.',
      'Add a watchdog timeout that halts motors if no signal arrives for > 500 ms.',
    ],
    practicalExample: {
      title: 'UART Cross-Wiring Rule',
      description:
        'When connecting an HC-05 Bluetooth module to an Arduino, always cross Transmit to Receive: HC-05 TX → Arduino RX, and HC-05 RX ← Arduino TX (through a voltage divider for 3.3V safety).',
      formulaOrSpec: 'TX → RX  |  RX ← TX  (9600 bps default)',
    },
    diagramType: 'uart-wireless',
    quiz: [
      {
        question: 'How must UART data lines connect between an Arduino and a Bluetooth module?',
        options: ['TX to TX and RX to RX', 'TX to RX and RX to TX', 'Both to 5V', 'Both to A0'],
        correctIndex: 1,
        explanation: 'Transmit (TX) on one device feeds Receive (RX) on the other.',
      },
      {
        question: 'What safety feature stops a runaway robot if a wireless phone app disconnects?',
        options: ['A bigger LED', 'A command watchdog timeout that stops motors', 'Removing the chassis screws', 'Increasing baud rate to 115200'],
        correctIndex: 1,
        explanation: 'If no heartbeat or command arrives within the timeout window, firmware halts all actuators safely.',
      },
    ],
  },
  {
    id: 'bluetooth-control',
    order: 15,
    level: 'Advanced',
    durationMinutes: 14,
    title: 'Bluetooth Control',
    summary: 'Parse smartphone commands reliably via HC-05 Serial or ESP32 BluetoothSerial.',
    definition:
      'Bluetooth robot control uses a short-range 2.4 GHz serial profile (SPP or BLE) to transmit directional and speed commands from a mobile app straight into the robot’s command parser.',
    simpleExplanation:
      'Once paired, the HC-05 module behaves just like a wireless USB cable sending characters to Serial.read(). Remember to unplug RX/TX while uploading code to an Uno via USB!',
    whyUsed: [
      'Low setup effort with widely available mobile controller apps.',
      'Ideal first wireless project before jumping to full Wi-Fi servers.',
      'Supports instant speed slider updates alongside directional buttons.',
    ],
    howItWorks: [
      'Initialize SoftwareSerial(10, 11) so the main hardware Serial port stays free for USB debugging.',
      'Read incoming bytes and switch behavior based on command characters.',
      'Add a 1kΩ / 2kΩ voltage divider on the Arduino TX → HC-05 RX line to step 5V down to 3.3V.',
    ],
    practicalExample: {
      title: 'Standard Single-Byte Command Protocol',
      description:
        'Use F = Forward, B = Backward, L = Left, R = Right, S = Stop, and digits 1–9 to scale PWM drive speed smoothly.',
      formulaOrSpec: 'SoftwareSerial bt(10, 11);  // RX=10, TX=11',
    },
    diagramType: 'uart-wireless',
    quiz: [
      {
        question: 'Why is SoftwareSerial often used with an HC-05 module on an Arduino Uno?',
        options: ['It increases motor torque', 'It keeps hardware pins 0/1 free for USB code uploads and Serial Monitor', 'It converts Bluetooth to Wi-Fi', 'It lowers battery voltage'],
        correctIndex: 1,
        explanation: 'Using pins 10/11 avoids upload conflicts on the Uno hardware UART pins 0 and 1.',
      },
      {
        question: 'Why should a resistor divider sit on Arduino TX feeding HC-05 RX?',
        options: ['To blink the pairing LED', 'To drop 5V Arduino logic down to safe 3.3V for HC-05 RX', 'To invert the signal', 'To boost Bluetooth range to 100 m'],
        correctIndex: 1,
        explanation: 'Most HC-05 RX pins are 3.3V logic; stepping down 5V protects the radio module.',
      },
    ],
  },
  {
    id: 'iot-robotics',
    order: 16,
    level: 'Advanced',
    durationMinutes: 18,
    title: 'IoT Robotics',
    summary: 'Connect ESP32 robots to local web dashboards and real-time telemetry endpoints.',
    definition:
      'Internet of Things (IoT) robotics networks physical robots over IP using Wi-Fi HTTP, MQTT, or WebSockets so operators can command and monitor machines from any browser.',
    simpleExplanation:
      'An ESP32 can host its own miniature web server right inside the robot! Connect your phone or laptop to the network, open the IP address, and tap buttons to drive while reading live sensor graphs.',
    whyUsed: [
      'Enables remote inspection, smart agriculture monitoring, and lab telemetry.',
      'Replaces platform-specific phone apps with a universal web interface.',
      'Allows logging temperature, gas, and distance trends over time.',
    ],
    howItWorks: [
      'Connect ESP32 to Wi-Fi (STA mode) or launch its own hotspot (AP mode).',
      'Expose HTTP endpoints like /drive?cmd=forward and /telemetry returning JSON.',
      'Keep network calls lightweight so motor safety timeouts remain responsive.',
    ],
    practicalExample: {
      title: 'ESP32 AP Mode Field Control',
      description:
        'Broadcasting a local Wi-Fi network from the robot guarantees live browser control inside classrooms even without campus internet access.',
      formulaOrSpec: 'GET /cmd?dir=F&speed=200  →  200 OK {"distance": 42}',
    },
    diagramType: 'uart-wireless',
    quiz: [
      {
        question: 'What advantage does ESP32 Access Point (AP) mode offer during a classroom demo?',
        options: ['It charges the battery wirelessly', 'Students can connect directly even without an external Wi-Fi router', 'It makes DC motors silent', 'It replaces the L298N driver'],
        correctIndex: 1,
        explanation: 'AP mode lets the ESP32 create its own local Wi-Fi hotspot for reliable offline demos.',
      },
      {
        question: 'Which lightweight publish/subscribe protocol is widely used for IoT robot telemetry?',
        options: ['HDMI', 'MQTT', 'SPI', 'USB-C'],
        correctIndex: 1,
        explanation: 'MQTT is designed for small, low-bandwidth packets between embedded devices and brokers.',
      },
    ],
  },
  {
    id: 'sensor-integration',
    order: 17,
    level: 'Advanced',
    durationMinutes: 16,
    title: 'Sensor Integration',
    summary: 'Combine multiple sensors cleanly using filtering, calibration, and priority rules.',
    definition:
      'Sensor integration fuses data from complementary sensors—such as ultrasonic range, IR cliff detectors, and flame photodiodes—so the robot resolves noisy or conflicting inputs reliably.',
    simpleExplanation:
      'One noisy ultrasonic bounce shouldn’t make a robot spin in circles. Taking the median of 3 readings removes stray spikes, and assigning safety priorities ensures a cliff or fire always overrides cruise mode.',
    whyUsed: [
      'Compensates for blind spots (e.g., ultrasonic misses thin angled wires; IR catches them).',
      'Prevents erratic jitter via moving average or median filters.',
      'Establishes clear safety hierarchy across competing sensor triggers.',
    ],
    howItWorks: [
      'Sample fast sensors continuously and slower sensors on timed schedules.',
      'Filter raw measurements before passing them into navigation decisions.',
      'Rank rules: Safety (cliff/fire/stop) > Obstacle Avoidance > Goal Tracking.',
    ],
    practicalExample: {
      title: 'Median-of-3 Ultrasonic Filter',
      description:
        'Taking three quick readings spaced 15 ms apart and picking the middle value immediately rejects single stray echo timeouts.',
      formulaOrSpec: 'Priority: Emergency Stop > Obstacle (< 22 cm) > Line/Goal',
    },
    diagramType: 'ultrasonic-echo',
    quiz: [
      {
        question: 'Which simple filter removes occasional extreme spike errors from ultrasonic readings?',
        options: ['Random shuffle', 'Median of 3 readings', 'Multiplying by 10', 'Ignoring every negative wheel turn'],
        correctIndex: 1,
        explanation: 'A median filter discards outlier spikes without distorting crisp obstacle edges.',
      },
      {
        question: 'In a multi-sensor robot, which rule should hold highest decision priority?',
        options: ['LED blink pattern', 'Safety stop / hazard detection', 'Top driving speed', 'Logo screen refresh'],
        correctIndex: 1,
        explanation: 'Safety constraints must always override navigation or cosmetic tasks.',
      },
    ],
  },
  {
    id: 'robot-navigation',
    order: 18,
    level: 'Advanced',
    durationMinutes: 18,
    title: 'Robot Navigation',
    summary: 'Steer around obstacles using scan-compare sweeps, odometry, and dead reckoning.',
    definition:
      'Robot navigation determines where a robot is, where obstacles sit, and which heading moves it safely toward a destination using strategies from reactive scanning to SLAM.',
    simpleExplanation:
      'Beginner robots navigate reactively: look left, look right, pick the clearer side. Advanced rovers count wheel rotations (encoders) and track heading (IMU) to know exactly how far they traveled.',
    whyUsed: [
      'Prevents robots from getting trapped in corners or repeating loops.',
      'Improves straight-line accuracy when left and right DC motors vary slightly.',
      'Prepares students for ROS, lidar mapping, and warehouse AGVs.',
    ],
    howItWorks: [
      'Reactive Scan: Servo sweeps ultrasonic sensor across 30°, 90°, and 150° to pick maximum clearance.',
      'Odometry: Wheel encoders count ticks per revolution to estimate distance traveled.',
      'Heading Hold: IMU/gyroscope keeps turns precise at 90° despite floor friction changes.',
    ],
    practicalExample: {
      title: 'Left vs Right Clearance Decision',
      description:
        'When front distance drops below 22 cm, stop, scan left (150°) and right (30°). If left > right and > 25 cm, turn left; otherwise reverse briefly and turn right.',
      formulaOrSpec: 'Arc distance = (Encoder Ticks / Ticks Per Rev) × π × Wheel Diameter',
    },
    diagramType: 'autonomous-loop',
    quiz: [
      {
        question: 'Which sensor helps measure exact wheel rotation distance for robot odometry?',
        options: ['Flame Sensor', 'Rotary Wheel Encoder', 'Gas Sensor', 'Buzzer'],
        correctIndex: 1,
        explanation: 'Wheel encoders count pulses as the shaft rotates so firmware can calculate linear travel distance.',
      },
      {
        question: 'What happens if both scanned left and right paths are blocked (< 20 cm)?',
        options: ['Accelerate forward', 'Reverse briefly and pivot further to escape', 'Disable the battery', 'Turn off the servo permanently'],
        correctIndex: 1,
        explanation: 'Backing up clears the tight corner before attempting a wider 180° escape pivot.',
      },
    ],
  },

  // EXPERT (5)
  {
    id: 'advanced-robotics',
    order: 19,
    level: 'Expert',
    durationMinutes: 19,
    title: 'Advanced Robotics',
    summary: 'Examine closed-loop PID control, real-time architecture, and power budgeting.',
    definition:
      'Advanced robotics integrates mathematical control theory (PID), calibrated sensor fusion, robust power distribution, and modular software architectures for high-reliability autonomous machines.',
    simpleExplanation:
      'A basic line follower wobbles left and right aggressively. A PID controller measures how far off-line the bot is (P), how long it has been drifting (I), and how fast it is swinging back (D) to glide smoothly.',
    whyUsed: [
      'Delivers smooth, fast tracking on curved tracks and robotic arms.',
      'Prevents overshoot, oscillation, and mechanical gear wear.',
      'Scales hobby prototypes into competition-ready engineering builds.',
    ],
    howItWorks: [
      'P (Proportional): Corrects proportionally to present error.',
      'I (Integral): Eliminates tiny steady-state drift over time.',
      'D (Derivative): Dampens fast swings so the robot settles cleanly on target.',
    ],
    practicalExample: {
      title: 'PID Line Follower Steering Formula',
      description:
        'Compute correction = Kp×error + Ki×sumError + Kd×(error − prevError), then add to left wheel speed and subtract from right wheel speed.',
      formulaOrSpec: 'u(t) = Kp·e(t) + Ki·∫e(t)dt + Kd·de(t)/dt',
    },
    diagramType: 'pwm-wave',
    quiz: [
      {
        question: 'In a PID controller, which term dampens rapid oscillation and overshoot?',
        options: ['Proportional (P)', 'Derivative (D)', 'Power (W)', 'Delay (ms)'],
        correctIndex: 1,
        explanation: 'The Derivative term responds to the rate of error change, braking fast swings before overshoot.',
      },
      {
        question: 'Why is clean power budgeting critical on multi-servo robots?',
        options: ['Peak stall current across 4 servos can exceed a USB port’s limit', 'Servos prefer lower frequencies', 'Resistors expire faster', 'Wi-Fi stops working at low temperatures'],
        correctIndex: 0,
        explanation: 'Four micro servos moving under load can draw 2A+ spikes, requiring a dedicated regulated 5V/6V supply.',
      },
    ],
  },
  {
    id: 'robotic-arm-control',
    order: 20,
    level: 'Expert',
    durationMinutes: 20,
    title: 'Robotic Arm Control',
    summary: 'Master joint angles, smooth interpolation, mechanical limits, and gripper torque.',
    definition:
      'Robotic arm control coordinates multiple rotational joints (base, shoulder, elbow, wrist, gripper) to position an end-effector accurately in 3D space without colliding or overloading servos.',
    simpleExplanation:
      'Never command a servo to jump straight from 0° to 180° at full speed—it shakes the frame and spikes current. Move 1° every 15–20 ms for silky, industrial-grade arm motion.',
    whyUsed: [
      'Automates pick-and-place sorting, dispensing, and lab handling.',
      'Protects plastic gear trains from sudden impact torque.',
      'Introduces forward and inverse kinematics using trigonometry.',
    ],
    howItWorks: [
      'Record safe minimum/maximum angle limits for every joint to prevent stalling.',
      'Interpolate smoothly between currentAngle and targetAngle each tick.',
      'Supply an external 5V 2–3A regulator solely for the servo rail with common GND.',
    ],
    practicalExample: {
      title: 'Safe Pick-and-Place Sequence',
      description:
        'Home → Open Gripper → Rotate Base to Source → Lower Elbow → Close Gripper → Lift → Rotate to Bin → Release.',
      formulaOrSpec: 'Forward Kinematics: x = L1·cos(θ1) + L2·cos(θ1 + θ2)',
    },
    diagramType: 'kinematics-arm',
    quiz: [
      {
        question: 'Why should servo angles be incremented gradually (1° steps) instead of instant large jumps?',
        options: ['To erase flash memory', 'To create smooth motion, lower current spikes, and protect gears', 'To reverse the servo polarity', 'Because Arduino cannot store numbers above 90'],
        correctIndex: 1,
        explanation: 'Ramping angles smoothly eliminates violent frame jerks and lowers mechanical wear.',
      },
      {
        question: 'What happens if a robotic arm servo pushes beyond its mechanical frame stop?',
        options: ['It pauses politely', 'It stalls, draws high current, and risks stripping gears or overheating', 'It turns into a DC generator', 'It resets the potentiometer'],
        correctIndex: 1,
        explanation: 'Enforcing software min/max angle limits prevents physical binding and motor burnout.',
      },
    ],
  },
  {
    id: 'autonomous-robots',
    order: 21,
    level: 'Expert',
    durationMinutes: 18,
    title: 'Autonomous Robots',
    summary: 'Combine perception, mapping, localization, and decision planning into one stack.',
    definition:
      'An autonomous robot perceives its environment, estimates its own pose, plans collision-free paths, and executes control commands continuously without direct human steering.',
    simpleExplanation:
      'Think of autonomy as a four-layer sandwich: Sensors at the bottom, State Estimation above, Path Planning in the middle, and Motion Control commanding the wheels at the top.',
    whyUsed: [
      'Powers warehouse delivery robots, autonomous rovers, and inspection drones.',
      'Completes multi-step missions safely even when obstacles move unexpectedly.',
      'Reduces human workload in repetitive logistics and monitoring.',
    ],
    howItWorks: [
      'Perception detects walls, lines, beacons, or flames.',
      'Planning picks a clear trajectory around obstacles.',
      'Supervision monitors battery voltage, timeouts, and emergency-stop conditions.',
    ],
    practicalExample: {
      title: 'Two-Zone Autonomous Safety Envelope',
      description:
        'Cruise at 75% PWM when clearance > 45 cm, slow to 45% between 25–45 cm, and trigger evasive scan whenever distance < 25 cm.',
      formulaOrSpec: 'Zones: Clear (>45 cm) → Caution (25–45 cm) → Evade (<25 cm)',
    },
    diagramType: 'autonomous-loop',
    quiz: [
      {
        question: 'Which layer in an autonomous stack chooses a collision-free route toward a goal?',
        options: ['Battery Pack', 'Path Planning', 'Chassis Standoffs', 'USB Cable'],
        correctIndex: 1,
        explanation: 'The planning layer translates perceived obstacles and goal coordinates into safe motion commands.',
      },
      {
        question: 'What is the purpose of a “Caution” slow-down zone before an obstacle stop threshold?',
        options: ['To blink LEDs longer', 'To reduce braking inertia and improve turning accuracy', 'To cool down the Arduino chip', 'To save lines of code'],
        correctIndex: 1,
        explanation: 'Gradually reducing speed gives sensors extra time and keeps momentum from sliding past walls.',
      },
    ],
  },
  {
    id: 'multi-sensor-integration',
    order: 22,
    level: 'Expert',
    durationMinutes: 17,
    title: 'Multi-Sensor Integration',
    summary: 'Architect non-blocking sampling schedules and cross-validate sensor readings.',
    definition:
      'Multi-sensor integration harmonizes analog, digital, I2C, SPI, and UART sensors simultaneously on one controller with consistent timestamps and fault-tolerant validation.',
    simpleExplanation:
      'Instead of waiting blindly for one sensor to finish, give every sensor its own timer slot. If a sensor suddenly reports 0 or max-out errors repeatedly, flag it instead of trusting junk data.',
    whyUsed: [
      'Supports complex robots like firefighting rovers (flame + ultrasonic + smoke/gas).',
      'Maximizes reliability when one sensor type hits physical limits.',
      'Prevents bus collisions on shared I2C/SPI lines.',
    ],
    howItWorks: [
      'Assign unique I2C addresses or Chip Select (CS) pins for bus devices.',
      'Use non-blocking millis() intervals tailored to each sensor’s response time.',
      'Reject out-of-range readings before feeding them into control algorithms.',
    ],
    practicalExample: {
      title: 'Firefighting Robot Sensor Triad',
      description:
        'Left/Center/Right IR flame sensors locate fire direction, ultrasonic avoids furniture on approach, and a pump relay activates only when flame is confirmed at close range.',
      formulaOrSpec: 'Sampling: Flame 20 ms · Ultrasonic 60 ms · Gas (MQ-2) 250 ms',
    },
    diagramType: 'sense-think-act',
    quiz: [
      {
        question: 'Why do slow gas sensors (MQ-2) not need to be polled every 1 millisecond?',
        options: ['They burn out on read', 'Their chemical response changes slowly over hundreds of milliseconds', 'Arduino lacks math support', 'They erase EEPROM'],
        correctIndex: 1,
        explanation: 'Matching polling intervals to sensor physics frees processor time for fast safety and motion control.',
      },
      {
        question: 'How do multiple I2C sensors safely share the same SDA and SCL wires?',
        options: ['By soldering resistors directly across them', 'Each device uses a unique I2C address', 'By disconnecting unused sensors physically', 'By reversing ground wires'],
        correctIndex: 1,
        explanation: 'The I2C bus addresses each peripheral independently using its unique 7-bit address.',
      },
    ],
  },
  {
    id: 'robotics-applications',
    order: 23,
    level: 'Expert',
    durationMinutes: 14,
    title: 'Robotics Applications',
    summary: 'Connect student engineering projects to real-world industrial, medical, and space systems.',
    definition:
      'Applied robotics translates core laboratory principles—sensing, actuation, power regulation, and embedded control—into production systems across manufacturing, healthcare, agriculture, and exploration.',
    simpleExplanation:
      'Every major robot you admire started with the exact concepts you practice here: an ultrasonic distance loop scales to lidar, an L298N scales to brushless traction inverters, and a 4-DOF arm scales to surgical robots.',
    whyUsed: [
      'Demonstrates clear career pathways and capstone project value.',
      'Connects academic theory to measurable real-world impact.',
      'Inspires original student capstone proposals beyond tutorial kits.',
    ],
    howItWorks: [
      'Industrial Automation: Welding arms, CNC loaders, and autonomous pallet movers.',
      'Agriculture & Environment: Soil-moisture rovers, weed-sorting vision bots, fire scouts.',
      'Assistive & Medical: Prosthetic hands, lab pipetting arms, hospital delivery carts.',
    ],
    practicalExample: {
      title: 'Scaling Your Capstone Project',
      description:
        'A student obstacle-avoiding rover becomes a campus library shelf scanner or greenhouse monitor simply by upgrading chassis durability, encoders, and payload sensors.',
      formulaOrSpec: 'Prototype (Uno) → Connected Field Unit (ESP32) → Vision (RPi)',
    },
    diagramType: 'autonomous-loop',
    quiz: [
      {
        question: 'Which starter robotics concept directly scales into industrial warehouse navigation?',
        options: ['Blinking one LED', 'Closed-loop sensor feedback and motor odometry', 'Loose breadboard jumpers', 'Static ungrounded batteries'],
        correctIndex: 1,
        explanation: 'Modern warehouse AMRs combine obstacle perception, odometry, and safe velocity control loops.',
      },
      {
        question: 'Which upgrade path best adds live camera processing to an Arduino rover?',
        options: ['Adding more jumper wires', 'Pairing a Raspberry Pi for vision with a microcontroller for real-time motors', 'Replacing wheels with cardboard', 'Doubling resistor values'],
        correctIndex: 1,
        explanation: 'Splitting heavy computer vision (Linux SBC) from low-latency motor control (MCU) yields reliable systems.',
      },
    ],
  },
];

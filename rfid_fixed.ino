// 
//  ESP32 RFID Smart Card Access System
//  Fixed Version — Reliable Multi-Scan + Correct UID Matching
// 

#include <SPI.h>
#include <MFRC522.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// Pin Definitions 
#define SS_PIN    5
#define RST_PIN   4
#define GREEN_LED 26
#define RED_LED   27
#define BUZZER    25

//Objects 
MFRC522 rfid(SS_PIN, RST_PIN);
LiquidCrystal_I2C lcd(0x27, 16, 2);


//  HOW TO FIND YOUR CARD UID:
//  1. Upload this code
//  2. Open Serial Monitor at 115200 baud
//  3. Scan your card
//  4. You will see:  Scanned UID: F4:14:03:07
//  5. Copy those 4 bytes into the arrays below
 

// Authorized Card UIDs (byte arrays) 
// ⚠️ REPLACE these with your actual card UIDs from Serial Monitor
// Format: each group of 4 numbers is one card

byte card1[4] = {0xF4, 0x14, 0x03, 0x07};  // ← Your first card UID
byte card2[4] = {0x69, 0xFF, 0xCE, 0x11};  // ← Your second card UID

// Collect all cards into one list for easy checking
byte* authorizedCards[] = { card1, card2 };
const int TOTAL_CARDS = 2;  // Update this number if you add more cards



//  SETUP

void setup() {
  Serial.begin(115200);

  // Setup pins
  pinMode(GREEN_LED, OUTPUT);
  pinMode(RED_LED,   OUTPUT);
  pinMode(BUZZER,    OUTPUT);

  // Make sure all outputs start OFF
  digitalWrite(GREEN_LED, LOW);
  digitalWrite(RED_LED,   LOW);
  digitalWrite(BUZZER,    LOW);

  // Start I2C LCD
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("  Tap Card...  ");

  // Start SPI and RFID
  SPI.begin();
  rfid.PCD_Init();

  Serial.println("System Ready — Waiting for card...");
}


//  MAIN LOOP
 
void loop() {

  // Wait until a card is near the reader
  if (!rfid.PICC_IsNewCardPresent()) return;
  if (!rfid.PICC_ReadCardSerial())   return;

  // Print scanned UID to Serial Monitor (use this to find your UID)
  Serial.print("Scanned UID: ");
  for (byte i = 0; i < rfid.uid.size; i++) {
    if (rfid.uid.uidByte[i] < 0x10) Serial.print("0"); // leading zero
    Serial.print(rfid.uid.uidByte[i], HEX);
    if (i < rfid.uid.size - 1) Serial.print(":");
  }
  Serial.println();

  // Check if the scanned card is authorized
  if (isAuthorized(rfid.uid.uidByte)) {
    grantAccess();
  } else {
    denyAccess();
  }

  // ✅ CRITICAL: Reset RFID reader AFTER every scan
  // This allows the reader to detect the NEXT card
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();

  // Small pause to prevent accidental double-scans
  delay(500);

  // Show ready message again
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("  Tap Card...  ");
}


 
//  FUNCTION: isAuthorized()
//  Compares scanned card bytes against all authorized cards
//  Returns true if matched, false if not

bool isAuthorized(byte* scannedUID) {

  for (int card = 0; card < TOTAL_CARDS; card++) {

    bool match = true;

    // Compare all 4 bytes of the UID
    for (int i = 0; i < 4; i++) {
      if (scannedUID[i] != authorizedCards[card][i]) {
        match = false;
        break;
      }
    }

    if (match) return true;  // Card is authorized
  }

  return false;  // Not in the list
}



//  FUNCTION: grantAccess()
//  Green LED + short beep + LCD message
 
void grantAccess() {
  Serial.println("Access GRANTED ✅");

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("  VALID CARD   ");
  lcd.setCursor(0, 1);
  lcd.print(" Access Granted");

  digitalWrite(GREEN_LED, HIGH);
  digitalWrite(RED_LED,   LOW);

  // Single short beep (safe for transistor)
  digitalWrite(BUZZER, HIGH);
  delay(200);
  digitalWrite(BUZZER, LOW);

  delay(1000);  // Keep green LED on for 1 second
  digitalWrite(GREEN_LED, LOW);
}


 
//  FUNCTION: denyAccess()
//  Red LED + triple short beep + LCD message

void denyAccess() {
  Serial.println("Access DENIED ❌");

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print(" INVALID CARD  ");
  lcd.setCursor(0, 1);
  lcd.print(" Access Denied ");

  digitalWrite(RED_LED,   HIGH);
  digitalWrite(GREEN_LED, LOW);

  // Triple short beeps (safer than one long beep)
  for (int i = 0; i < 3; i++) {
    digitalWrite(BUZZER, HIGH);
    delay(150);
    digitalWrite(BUZZER, LOW);
    delay(150);
  }

  delay(500);  // Keep red LED on briefly after beeps
  digitalWrite(RED_LED, LOW);
}

#include <SPI.h>
#include <MFRC522.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// RFID pins
#define SS_PIN 5
#define RST_PIN 4

// LEDs
#define GREEN_LED 26
#define RED_LED 27

// Buzzer
#define BUZZER 25

MFRC522 rfid(SS_PIN, RST_PIN);
LiquidCrystal_I2C lcd(0x27, 16, 2);

// VALID CARDS
String valid1 = "F4 14 3 7";
String valid2 = "69 FF CE 11";

void setup() {
  Serial.begin(115200);
  SPI.begin();
  rfid.PCD_Init();

  pinMode(BUZZER, OUTPUT);
  pinMode(GREEN_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);

  lcd.init();
  lcd.backlight();

  lcd.setCursor(0,0);
  lcd.print("Tap Card...");
}

void loop() {

  // wait for card
  if (!rfid.PICC_IsNewCardPresent()) return;
  if (!rfid.PICC_ReadCardSerial()) return;

  String uid = "";

  for (byte i = 0; i < rfid.uid.size; i++) {
    uid += String(rfid.uid.uidByte[i], HEX);
    if (i != rfid.uid.size - 1) uid += " ";
  }

  uid.toUpperCase();
  Serial.println(uid);

  lcd.clear();

  // ✅ VALID
  if (uid == valid1 || uid == valid2) {

    lcd.setCursor(0,0);
    lcd.print("VALID CARD");

    digitalWrite(GREEN_LED, HIGH);
    digitalWrite(RED_LED, LOW);

    digitalWrite(BUZZER, HIGH);
    delay(500);
    digitalWrite(BUZZER, LOW);

    delay(1000);

    digitalWrite(GREEN_LED, LOW);
  }

  // ❌ INVALID
  else {

    lcd.setCursor(0,0);
    lcd.print("INVALID CARD");

    digitalWrite(RED_LED, HIGH);
    digitalWrite(GREEN_LED, LOW);

    for(int i=0;i<3;i++){
      digitalWrite(BUZZER, HIGH);
      delay(300);
      digitalWrite(BUZZER, LOW);
      delay(200);
    }

    digitalWrite(RED_LED, LOW);
  }

  delay(1000);

  lcd.clear();
  lcd.print("Tap Card...");

  // 🔥 VERY IMPORTANT FIX
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
}